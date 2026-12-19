'use server';

import { revalidatePath } from 'next/cache';
import { requireAdmin } from '@/lib/auth';
import { clearExpiredVisitorData, countVisitEventsBetween } from '@/services/visitor-analytics.service';

export async function clearExpiredVisitorDataAction() {
    await requireAdmin();
    const deletedCount = await clearExpiredVisitorData();
    revalidatePath('/admin/visitor-analytics');
    return { deletedCount };
}

export async function getTodayRequestCountAction(startIso: string, endIso: string) {
    await requireAdmin();
    const start = new Date(startIso);
    const end = new Date(endIso);
    const duration = end.getTime() - start.getTime();

    if (!Number.isFinite(start.getTime()) || !Number.isFinite(end.getTime()) || duration <= 0 || duration > 26 * 60 * 60 * 1000) {
        return { count: 0 };
    }

    return { count: await countVisitEventsBetween(start, end) };
}

