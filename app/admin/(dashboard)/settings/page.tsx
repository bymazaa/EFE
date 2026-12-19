import SettingsForm from '@/app/components/admin/SettingsForm';
import { getSettings } from '@/services/settings.service';

export const metadata = {
    title: 'Store Settings',
};

export default async function SiteSettingsPage() {
    const settings = await getSettings();

    return (
        <div className="w-full max-w-7xl">
            <SettingsForm initialSettings={settings} />
        </div>
    );
}

