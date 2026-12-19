import { connectDB } from '@/lib/mongodb';
import { Admin } from '@/models/Admin';
import { SiteSettings } from '@/models/SiteSettings';
import { hashPassword } from '@/lib/password';
import type { InitialSetupInput } from '@/lib/validation/setup.schema';

export async function isInitialSetupComplete(): Promise<boolean> {
    await connectDB();
    return Boolean(await Admin.exists({ isSuperAdmin: true }));
}

export async function createInitialSuperAdmin(input: InitialSetupInput) {
    await connectDB();

    // Ensure the first-run claim stays one-time even under concurrent requests.
    await Admin.collection.createIndex(
        { isSuperAdmin: 1 },
        {
            unique: true,
            partialFilterExpression: { isSuperAdmin: true },
            name: 'one_super_admin',
        },
    );

    if (await Admin.exists({ isSuperAdmin: true })) {
        throw new Error('Initial setup has already been completed.');
    }

    const passwordHash = await hashPassword(input.adminPassword);
    const admin = await Admin.create({
        name: input.adminName,
        email: input.adminEmail,
        passwordHash,
        isSuperAdmin: true,
        status: 'active',
        tokenVersion: 0,
        failedLoginAttempts: 0,
        lockUntil: null,
        resetPasswordTokenHash: null,
        resetPasswordTokenExpiresAt: null,
    });

    let settingsSaved = true;
    try {
        const { settings } = input;
        await SiteSettings.updateOne(
            { key: 'main' },
            {
                $set: {
                    brandName: settings.brandName,
                    description: settings.description,
                    logoUrl: settings.logoUrl,
                    address: settings.address,
                    websiteUrl: settings.websiteUrl,
                    phone: settings.phone,
                    email: settings.email,
                    shippingCost: settings.shippingCost,
                    social: settings.social,
                },
                $setOnInsert: { key: 'main' },
            },
            { upsert: true },
        );
    } catch (error) {
        settingsSaved = false;
        console.error('Initial admin was created, but store settings could not be saved:', error);
    }

    return { id: admin._id.toString(), tokenVersion: admin.tokenVersion, settingsSaved };
}
