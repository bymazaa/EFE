'use client';

import { Printer } from 'lucide-react';

export function PrintOrderButton() {
    const handlePrint = () => {
        window.print();
    };

    return (
        <button
            type="button"
            onClick={handlePrint}
            className="inline-flex items-center justify-center gap-2 rounded-2xl border border-gray-200 bg-white px-4 py-3 text-sm font-semibold text-chocolate shadow-2xl shadow-gray-50 transition hover:border-gray-300 hover:bg-gray-100 print:hidden"
        >
            <Printer className="h-4 w-4" />

            Print Invoice
        </button>
    );
}
