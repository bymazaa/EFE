'use server';

import { revalidatePath } from 'next/cache';
import { requireAdmin } from '@/lib/auth';
import { clearExpiredVisitorData } from '@/services/visitor-analytics.service';

export async function clearExpiredVisitorDataAction() {
    await requireAdmin();
    const deletedCount = await clearExpiredVisitorData();
    revalidatePath('/admin/visitor-analytics');
    return { deletedCount };
}
