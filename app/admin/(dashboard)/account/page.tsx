import AccountForm from '@/app/components/admin/AccountForm';
import { CurrentAdmin, getCurrentAdmin } from '@/lib/auth';

export default async function AccountPage() {
    const admin = (await getCurrentAdmin()) as CurrentAdmin;

    return (
           <div className="w-full max-w-7xl space-y-6">
            <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gray-700">Admin profile</p>
                <h1 className="mt-1 font-serif text-2xl font-bold leading-7 text-chocolate sm:text-3xl">Account</h1>

                <p className="mt-2 text-sm leading-5 text-chocolate-soft">
                    Manage your profile, password, and administrator access.
                </p>
            </div>

            <AccountForm
                initialAdmin={{
                    name: admin?.name || 'Unknow',
                    email: admin?.email || 'unknow@email.com',
                }}
            />
        </div>
    );
}

