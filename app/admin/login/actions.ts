'use server';

import { redirect } from 'next/navigation';
import { headers } from 'next/headers';
import { login } from '@/services/auth.service';
import type { ActionResult } from '@/lib/action-result';

/**
 * Used with React's useActionState: (prevState, formData) -> new state.
 * On success, redirects to /admin (redirect() must stay outside try/catch —
 * it works by throwing, and auth.service.login already handles its own
 * try/catch internally).
 */
export async function loginAction(
    _prevState: ActionResult | null,
    formData: FormData,
): Promise<ActionResult> {
    const requestHeaders = await headers();
    const forwardedFor = requestHeaders.get('x-forwarded-for');
    const ipAddress = forwardedFor?.split(',')[0]?.trim()
        || requestHeaders.get('x-real-ip')
        || 'Unknown';
    const result = await login({
        email: formData.get('email'),
        password: formData.get('password'),
    }, {
        ipAddress,
        userAgent: requestHeaders.get('user-agent') || 'Unknown',
    });

    if (result.success) {
        redirect('/admin');
    }

    return result;
}

