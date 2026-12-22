'use client';

import { FaWhatsapp } from 'react-icons/fa';

export function FooterWhatsAppLink({ href }: { href: string }) {
    const url = new URL(href);
    const phone = url.hostname === 'wa.me'
        ? url.pathname.replace(/\D/g, '')
        : (url.searchParams.get('phone') ?? '').replace(/\D/g, '');
    const text = url.searchParams.get('text');
    const webQuery = new URLSearchParams({ phone, type: 'phone_number', app_absent: '0' });
    if (text) webQuery.set('text', text);
    const mobileQuery = new URLSearchParams();
    if (text) mobileQuery.set('text', text);
    const webHref = phone ? `https://web.whatsapp.com/send/?${webQuery.toString()}` : href;
    const mobileHref = phone ? `https://wa.me/${phone}${mobileQuery.size ? `?${mobileQuery.toString()}` : ''}` : href;

    return (
        <a href={webHref} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"
            onClick={(event) => {
                const isMobile = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent)
                    || window.matchMedia('(max-width: 1023px) and (pointer: coarse)').matches;
                event.currentTarget.href = isMobile ? mobileHref : webHref;
            }}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-border bg-surface text-chocolate-soft transition-all hover:border-primary/30 hover:bg-primary/10 hover:text-primary">
            <FaWhatsapp className="h-4 w-4" />
        </a>
    );
}
