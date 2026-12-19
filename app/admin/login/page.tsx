import type { Metadata } from 'next';

import Image from 'next/image';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { ArrowLeft, ShieldCheck } from 'lucide-react';

import { getCurrentAdmin } from '@/lib/auth';
import { getSettings } from '@/services/settings.service';
import { isInitialSetupComplete } from '@/services/setup.service';

import { Card, CardBody } from '@/app/components/ui/Card';
import { LoginForm } from '@/app/components/admin/LoginForm';
import { ForgotPasswordModal } from '@/app/components/admin/ForgotPasswordModal';

export const metadata: Metadata = {
    title: 'Admin Login',
    robots: { index: false, follow: false },
};

export default async function AdminLoginPage() {
    const admin = await getCurrentAdmin();

    if (admin) redirect('/admin');
    if (!(await isInitialSetupComplete())) redirect('/setup');

    const settings = await getSettings();

    return (
        <div className="flex min-h-screen items-center justify-center bg-cream px-6 py-16">
            <div className="w-full max-w-md">
                <Link
                    href="/"
                    className="mb-7 inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-sm font-medium text-chocolate-soft shadow-sm transition hover:border-gray-300 hover:bg-gray-100 hover:text-chocolate"
                >
                    <ArrowLeft className="h-4 w-4" />
                    Back to storefront
                </Link>

                <div className="mb-7 text-center">
                    {settings.logoUrl ? (
                        <Image
                            src={settings.logoUrl}
                            alt={settings.brandName}
                            width={72}
                            height={72}
                            className="mx-auto mb-4 rounded-xl object-contain"
                        />
                    ) : null}

                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-amber-700">
                        {settings.brandName}
                    </p>

                    <h1 className="mt-2 font-serif text-3xl font-bold tracking-tight text-chocolate">
                        Welcome back
                    </h1>
                    <p className="mt-2 text-sm text-chocolate-soft">Sign in to manage your storefront.</p>
                </div>

                <Card elevation="lifted" className="overflow-hidden rounded-2xl border-gray-200 shadow-2xl shadow-gray-100">
                    <CardBody className="p-5 sm:p-7">
                        <div className="mb-6 flex items-center gap-2 rounded-xl border border-emerald-100 bg-emerald-50/70 px-3.5 py-3 text-xs font-medium text-emerald-800">
                            <ShieldCheck className="h-4 w-4 shrink-0" />
                            Secure administrator access
                        </div>
                        <LoginForm />

                        <div className="mt-4 text-center">
                            <ForgotPasswordModal />
                        </div>
                    </CardBody>
                </Card>

                <p className="mt-6 text-center text-[13px] text-chocolate-muted">
                    Restricted area. Access is limited to store administrators.
                </p>
            </div>
        </div>
    );
}

