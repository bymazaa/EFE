import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { ShieldCheck, Store } from 'lucide-react';
import { SetupWizardForm } from '@/app/components/setup/SetupWizardForm';
import { SITE_URL } from '@/lib/constants';
import { isInitialSetupComplete } from '@/services/setup.service';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
    title: 'Initial Store Setup',
    robots: { index: false, follow: false },
};

export default async function InitialSetupPage() {
    if (await isInitialSetupComplete()) redirect('/');

    return (
        <main className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 px-4 py-8 sm:px-6 sm:py-12">
            <div className="mx-auto max-w-3xl">
                <header className="mb-7 text-center sm:mb-9">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-gray-950 text-white shadow-lg shadow-gray-300"><Store className="h-5 w-5" /></div>
                    <p className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-gray-500"><ShieldCheck className="h-3.5 w-3.5" /> First-time setup</p>
                    <h1 className="mt-2 font-serif text-3xl font-bold tracking-tight text-gray-950 sm:text-4xl">Set up your store</h1>
                    <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-gray-600">Create the super administrator account and set your store profile. You can change these details later in Store Settings.</p>
                </header>
                <SetupWizardForm defaultWebsiteUrl={SITE_URL.startsWith('https://') ? SITE_URL : ''} />
            </div>
        </main>
    );
}
