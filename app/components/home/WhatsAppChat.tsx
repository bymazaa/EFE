
'use client';

import {
    useEffect,
    useRef,
    useState,
    type FormEvent,
} from 'react';

import { Send, ShoppingCart, X } from 'lucide-react';
import { SiWhatsapp } from 'react-icons/si';
import { toast } from 'sonner';
import Link from 'next/link';
import { useCartCount } from '@/store/cart.store';

const QUICK_MESSAGES = [
    'Hi! I have a question about an order.',
    'Can you help me choose a product?',
    'I want to know about shipping.',
];

interface WhatsAppChatProps {
    whatsappNumber: string;
}

export function WhatsAppChat({
    whatsappNumber,
}: WhatsAppChatProps) {
    const normalizedNumber =
        whatsappNumber?.replace(/\D/g, '') || '';

    const [isOpen, setIsOpen] = useState(false);
    const [message, setMessage] = useState('');
    const cartCount = useCartCount();

    const panelRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLTextAreaElement>(null);

    /**
     * =========================================================
     * Toggle chat
     * =========================================================
     */
    function handleToggle() {
        if (!normalizedNumber) {
            toast.warning(
                'WhatsApp is not configured.',
                {
                    description:
                        'Please add a valid WhatsApp number in your site settings.',
                },
            );

            return;
        }

        setIsOpen((value) => !value);
    }

    /**
     * =========================================================
     * Close on outside click
     * =========================================================
     */
    useEffect(() => {
        if (!isOpen) return;

        const handleMouseDown = (event: MouseEvent) => {
            if (
                panelRef.current &&
                !panelRef.current.contains(
                    event.target as Node,
                )
            ) {
                setIsOpen(false);
            }
        };

        document.addEventListener(
            'mousedown',
            handleMouseDown,
        );

        return () => {
            document.removeEventListener(
                'mousedown',
                handleMouseDown,
            );
        };
    }, [isOpen]);

    /**
     * =========================================================
     * Close with Escape
     * =========================================================
     */
    useEffect(() => {
        if (!isOpen) return;

        const handleKeyDown = (
            event: KeyboardEvent,
        ) => {
            if (event.key === 'Escape') {
                setIsOpen(false);
            }
        };

        document.addEventListener(
            'keydown',
            handleKeyDown,
        );

        return () => {
            document.removeEventListener(
                'keydown',
                handleKeyDown,
            );
        };
    }, [isOpen]);

    /**
     * =========================================================
     * Focus input when opened
     * =========================================================
     */
    useEffect(() => {
        if (!isOpen) return;

        const timer = window.setTimeout(() => {
            inputRef.current?.focus();
        }, 120);

        return () => {
            window.clearTimeout(timer);
        };
    }, [isOpen]);

    /**
     * =========================================================
     * Send WhatsApp message
     * =========================================================
     */
    function handleSubmit(
        event: FormEvent<HTMLFormElement>,
    ) {
        event.preventDefault();

        const trimmedMessage = message.trim();

        if (!trimmedMessage) {
            inputRef.current?.focus();
            return;
        }

        if (!normalizedNumber) {
            toast.warning(
                'WhatsApp number is unavailable.',
                {
                    description:
                        'Please configure a valid WhatsApp number first.',
                },
            );

            return;
        }

        const encodedMessage =
            encodeURIComponent(trimmedMessage);

        const whatsappLink =
            `https://wa.me/${normalizedNumber}?text=${encodedMessage}`;

        window.open(
            whatsappLink,
            '_blank',
            'noopener,noreferrer',
        );

        setMessage('');
        setIsOpen(false);
    }

    /**
     * =========================================================
     * Quick message
     * =========================================================
     */
    function handleQuickMessage(
        value: string,
    ) {
        setMessage(value);

        window.setTimeout(() => {
            inputRef.current?.focus();
        }, 0);
    }

    return (
        <>
        <div
            ref={panelRef}
            className="fixed bottom-5 left-4 z-[90] sm:bottom-6 sm:left-6"
        >
            {/* =====================================================
                Chat panel
            ====================================================== */}
            {isOpen && (
                <div
                    className="
                        absolute
                        bottom-[68px]
                        left-0
                        w-[calc(100vw-2rem)]
                        max-w-[360px]
                        overflow-hidden
                        rounded-2xl
                        border
                        border-gray-200
                        bg-white
                        shadow-2xl
                        shadow-black/15
                        animate-in
                        fade-in
                        slide-in-from-bottom-3
                        duration-200
                    "
                >
                    {/* Header */}
                    <div className="bg-[#25D366] px-4 py-4 text-white">
                        <div className="flex items-center justify-between gap-3">
                            <div className="flex min-w-0 items-center gap-3">
                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/15">
                                    <SiWhatsapp className="h-5 w-5" />
                                </div>

                                <div className="min-w-0">
                                    <p className="truncate text-sm font-semibold">
                                        Chat with us
                                    </p>

                                    <p className="mt-0.5 text-[11px] text-white/80">
                                        We usually reply quickly
                                    </p>
                                </div>
                            </div>

                            <button
                                type="button"
                                onClick={() =>
                                    setIsOpen(false)
                                }
                                aria-label="Close WhatsApp chat"
                                className="
                                    flex
                                    h-8
                                    w-8
                                    shrink-0
                                    cursor-pointer
                                    items-center
                                    justify-center
                                    rounded-full
                                    text-white
                                    transition
                                    hover:bg-white/15
                                "
                            >
                                <X className="h-4 w-4" />
                            </button>
                        </div>
                    </div>

                    {/* Body */}
                    <div className="bg-[#fffaf5] p-4">
                        {/* Welcome message */}
                        <div className="rounded-2xl rounded-tl-md bg-white px-3.5 py-3 shadow-sm ring-1 ring-gray-200">
                            <p className="text-xs font-medium leading-5 text-slate-700">
                                Hi! 👋
                                <br />
                                How can we help you
                                today?
                            </p>
                        </div>

                        {/* Quick messages */}
                        <div className="mt-3 space-y-2">
                            {QUICK_MESSAGES.map(
                                (quickMessage) => (
                                    <button
                                        key={quickMessage}
                                        type="button"
                                        onClick={() =>
                                            handleQuickMessage(
                                                quickMessage,
                                            )
                                        }
                                        className="
                                            block
                                            w-full
                                            cursor-pointer
                                            rounded-xl
                                            border
                                            border-gray-200
                                            bg-white
                                            px-3
                                            py-2.5
                                            text-left
                                            text-[11px]
                                            font-medium
                                            leading-4
                                            text-slate-600
                                            transition
                                            hover:border-gray-300
                                            hover:bg-gray-100
                                            hover:text-slate-800
                                        "
                                    >
                                        {quickMessage}
                                    </button>
                                ),
                            )}
                        </div>

                        {/* Composer */}
                        <form
                            onSubmit={handleSubmit}
                            className="mt-3"
                        >
                            <div className="rounded-xl border border-gray-200 bg-white p-2 shadow-sm focus-within:border-gray-400 focus-within:ring-2 focus-within:ring-gray-700/10">
                                <textarea
                                    ref={inputRef}
                                    value={message}
                                    onChange={(event) =>
                                        setMessage(
                                            event.target.value,
                                        )
                                    }
                                    placeholder="Write your message..."
                                    rows={3}
                                    maxLength={500}
                                    className="
                                        w-full
                                        resize-none
                                        border-0
                                        bg-transparent
                                        px-1
                                        py-1
                                        text-xs
                                        leading-5
                                        text-slate-800
                                        outline-none
                                        placeholder:text-slate-400
                                    "
                                />

                                <div className="flex items-center justify-between gap-3 border-t border-gray-100 pt-2">
                                    <span className="text-[10px] text-slate-400">
                                        WhatsApp will open next
                                    </span>

                                    <button
                                        type="submit"
                                        disabled={
                                            !message.trim()
                                        }
                                        className="
                                            inline-flex
                                            h-9
                                            cursor-pointer
                                            items-center
                                            justify-center
                                            gap-1.5
                                            rounded-lg
                                            bg-[#25D366]
                                            px-3.5
                                            text-xs
                                            font-semibold
                                            text-white
                                            transition
                                            hover:bg-[#20bd5a]
                                            disabled:cursor-not-allowed
                                            disabled:opacity-50
                                        "
                                    >
                                        Send
                                        <Send className="h-3.5 w-3.5" />
                                    </button>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* =====================================================
                Floating button
            ====================================================== */}
            <div className="flex items-center gap-3">
                <button
                    type="button"
                    onClick={handleToggle}
                    aria-label={
                        isOpen
                            ? 'Close WhatsApp chat'
                            : 'Open WhatsApp chat'
                    }
                    aria-expanded={isOpen}
                    className="
                    group
                    relative
                    flex
                    h-14
                    w-14
                    cursor-pointer
                    items-center
                    justify-center
                    rounded-full
                    bg-[#25D366]
                    text-white
                    bg-gradient-to-br
                    from-[#2be174]
                    to-[#1fb95a]
                    shadow-2xl
                    shadow-[#128c4a]/35
                    transition-all
                    duration-200
                    hover:scale-105
                    hover:bg-[#20bd5a]
                    active:scale-95
                    sm:h-15
                    sm:w-15
                "
            >
                {!isOpen && (
                    <span
                        className="absolute inset-0 rounded-full bg-[#25D366]/50 motion-reduce:animate-none animate-ping"
                        style={{ animationDuration: '3.5s', animationDelay: '0.8s' }}
                    />
                )}

                {isOpen ? (
                    <X className="h-6 w-6" />
                ) : (
                    <SiWhatsapp className="h-7 w-7 transition-transform duration-200 group-hover:scale-110" />
                )}

                {!isOpen && (
                    <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full border-2 border-white bg-emerald-500">
                        <span className="h-1.5 w-1.5 rounded-full bg-white" />
                    </span>
                )}
                </button>
            </div>
        </div>
        {cartCount > 0 ? (
            <div className="fixed right-4 top-1/2 z-[90] -translate-y-1/2 sm:right-6">
                <Link
                    href="/cart"
                    aria-label={`View cart, ${cartCount} ${cartCount === 1 ? 'item' : 'items'}`}
                    className="group relative flex h-14 w-14 animate-pulse items-center justify-center rounded-full border border-gray-600 bg-gradient-to-br from-gray-700 to-gray-950 text-white shadow-xl shadow-gray-900/25 transition hover:scale-105 hover:from-gray-600 hover:to-gray-900 active:scale-95 motion-reduce:animate-none sm:h-15 sm:w-15"
                >
                    <span className="absolute inset-0 rounded-full bg-gray-500/30 motion-reduce:animate-none animate-ping" style={{ animationDuration: '3.2s', animationDelay: '1s' }} />
                    <ShoppingCart className="relative h-6 w-6 transition-transform duration-200 group-hover:-rotate-6 group-hover:scale-110" strokeWidth={1.9} />
                    <span className="absolute -right-1 -top-1 flex h-6 min-w-6 animate-bounce items-center justify-center rounded-full border-2 border-white bg-emerald-500 px-1 text-[10px] font-bold leading-none text-white shadow-md motion-reduce:animate-none">{cartCount > 99 ? '99+' : cartCount}</span>
                </Link>
            </div>
        ) : null}
        </>
    );
}

