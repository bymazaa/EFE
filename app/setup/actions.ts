'use server';

import { timingSafeEqual } from 'node:crypto';
import { createSession } from '@/lib/auth';
import { initialSetupSchema } from '@/lib/validation/setup.schema';
import { createInitialSuperAdmin, isInitialSetupComplete } from '@/services/setup.service';

type InitialSetupActionResult =
    | { success: false; error: string }
    | { success: true; settingsSaved: boolean };

export async function completeInitialSetupAction(input: unknown): Promise<InitialSetupActionResult> {
    const parsed = initialSetupSchema.safeParse(input);
    if (!parsed.success) {
        return { success: false, error: parsed.error.issues[0]?.message ?? 'Check the setup details and try again.' };
    }

    const expectedSecret = process.env.SETUP_SECRET;
    if (!expectedSecret || expectedSecret.startsWith('replace-with-')) {
        return { success: false, error: 'Configure a private SETUP_SECRET in the server environment before continuing.' };
    }

    const supplied = Buffer.from(parsed.data.setupSecret);
    const expected = Buffer.from(expectedSecret);
    if (supplied.length !== expected.length || !timingSafeEqual(supplied, expected)) {
        return { success: false, error: 'The setup secret is incorrect.' };
    }

    try {
        if (await isInitialSetupComplete()) {
            return { success: false, error: 'Setup has already been completed. Please sign in.' };
        }

        const result = await createInitialSuperAdmin(parsed.data);
        await createSession({ id: result.id, tokenVersion: result.tokenVersion });
        return {
            success: true,
            settingsSaved: result.settingsSaved,
        };
    } catch (error) {
        console.error('Initial store setup failed:', error);
        return {
            success: false,
            error: error instanceof Error && error.message.includes('already')
                ? 'Setup has already been completed. Please sign in.'
                : 'Setup could not be completed. Check the database connection and try again.',
        };
    }
}
