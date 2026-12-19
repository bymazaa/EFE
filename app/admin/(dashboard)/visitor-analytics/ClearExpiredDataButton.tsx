'use client';

import { useState, useTransition } from 'react';
import { toast } from 'sonner';
import { Trash2 } from 'lucide-react';
import { ConfirmModal } from '@/app/components/ui/ConfirmModal';
import { clearExpiredVisitorDataAction } from './actions';

export function ClearExpiredDataButton() {
    const [pending, startTransition] = useTransition();
    const [message, setMessage] = useState('');
    const [isConfirmOpen, setIsConfirmOpen] = useState(false);

    function clearData() {
        startTransition(async () => {
            try {
                const result = await clearExpiredVisitorDataAction();
                setIsConfirmOpen(false);
                setMessage(`${result.deletedCount} old request${result.deletedCount === 1 ? '' : 's'} deleted.`);
                toast.success(`${result.deletedCount} old request${result.deletedCount === 1 ? '' : 's'} deleted`);
            } catch {
                toast.error('Could not clear old visitor data.');
            }
        });
    }

    return (
        <div className="flex flex-col items-end gap-2">
            <button type="button" onClick={() => setIsConfirmOpen(true)} disabled={pending} className="inline-flex h-10 items-center gap-2 rounded-lg border border-red-200 bg-white px-4 text-sm font-semibold text-red-700 transition hover:bg-red-50 disabled:opacity-50">
                <Trash2 className="h-4 w-4" />
                {pending ? 'Clearing…' : 'Clear data older than 30 days'}
            </button>
            <span aria-live="polite" className="text-xs text-slate-500">{message}</span>
            <ConfirmModal
                open={isConfirmOpen}
                title="Delete old visitor data?"
                description="This permanently deletes visitor requests older than 30 days from the database. This action cannot be undone."
                confirmLabel="Delete old data"
                isConfirming={pending}
                variant="danger"
                onConfirm={clearData}
                onCancel={() => setIsConfirmOpen(false)}
            />
        </div>
    );
}

