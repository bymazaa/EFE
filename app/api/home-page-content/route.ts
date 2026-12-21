import { revalidatePath, revalidateTag } from 'next/cache';
import { NextResponse } from 'next/server';

import { getCurrentAdmin } from '@/lib/auth';
import { homePageContentSchema } from '@/lib/validation/home-page-content.schema';
import { connectDB } from '@/lib/mongodb';
import { HomePageContent } from '@/models/HomePageContent';
import { getHomePageContent } from '@/services/home-page-content.service';

export async function PUT(request: Request) {
    if (!(await getCurrentAdmin())) {
        return NextResponse.json({ message: 'You must be signed in as an admin.' }, { status: 401 });
    }

    try {
        const parsed = homePageContentSchema.safeParse(await request.json());
        if (!parsed.success) {
            return NextResponse.json({ message: parsed.error.issues[0]?.message ?? 'Check the homepage content fields.' }, { status: 400 });
        }

        await connectDB();
        await HomePageContent.findOneAndUpdate(
            { key: 'main' },
            { $set: parsed.data },
            { upsert: true, new: true, runValidators: true, setDefaultsOnInsert: true },
        );

        revalidateTag('storefront-home-content', { expire: 0 });
        revalidatePath('/');
        revalidatePath('/about');
        revalidatePath('/admin/home-page-content');
        return NextResponse.json({ content: await getHomePageContent(), message: 'Homepage content saved.' });
    } catch (error) {
        console.error('Unable to save homepage content.', error);
        return NextResponse.json({ message: 'Could not save homepage content. Check the database connection and try again.' }, { status: 500 });
    }
}
