import { ResetPasswordForm } from '@/app/components/admin/ResetPasswordForm';
import type { Metadata } from 'next';

import { redirect } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';


export const metadata: Metadata = {
    title: 'Reset Password',
    robots: { index: false, follow: false },
};

type ResetPasswordPageProps = {
    searchParams: Promise<{
        token?: string;
    }>;
};

export default async function ResetPasswordPage({
    searchParams,
}: ResetPasswordPageProps) {
    const params = await searchParams;
    const token = params.token;

    if (!token) {
        redirect('/admin/login');
    }

    return (
        <div className="flex min-h-screen items-center justify-center bg-cream px-6 py-16">
            <div className="w-full max-w-sm">
                <Link href="/" className="mb-6 inline-flex items-center gap-2 rounded-lg px-2.5 py-2 text-sm font-medium text-gray-600 transition hover:bg-gray-100 hover:text-gray-900">
                    <ArrowLeft className="h-4 w-4" />
                    Back to home
                </Link>
                <div className="mb-8 text-center">
                    <h1 className="font-serif text-2xl text-chocolate">
                        Reset password
                    </h1>

                    <p className="mt-2 text-sm text-chocolate-muted">
                        Create a new password for your admin account.
                    </p>
                </div>

                <ResetPasswordForm token={token} />
            </div>
        </div>
    );
}
