'use client';

import { useEffect, useRef, useState, useTransition, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { Eye, EyeOff, MapPin, ShieldCheck, Store, UserRound } from 'lucide-react';
import { completeInitialSetupAction } from '@/app/setup/actions';

const inputClass = 'h-11 w-full rounded-xl border border-gray-200 bg-white px-3.5 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-gray-400 focus:ring-2 focus:ring-gray-200';
const labelClass = 'mb-1.5 block text-xs font-semibold text-gray-700';
const CALLING_CODES = ['880', '971', '966', '965', '974', '973', '968', '962', '961', '353', '358', '351', '420', '421', '852', '853', '886', '977', '91', '92', '93', '98', '60', '62', '63', '65', '66', '81', '82', '84', '44', '49', '33', '34', '39', '31', '32', '41', '43', '46', '47', '48', '61', '64', '27', '20', '7', '1'];

function formatInternationalPhone(value: string) {
    const digits = value.replace(/\D/g, '').slice(0, 15);
    if (!digits) return '';
    const callingCode = CALLING_CODES.find((code) => digits.startsWith(code)) ?? digits.slice(0, 3);
    const subscriber = digits.slice(callingCode.length).replace(/(\d{3})(?=\d)/g, '$1 ');
    return `+${callingCode}${subscriber ? ` ${subscriber}` : ''}`;
}

type AddressSuggestion = {
    properties: {
        formatted?: string;
        address_line1?: string;
        housenumber?: string;
        street?: string;
        city?: string;
        state?: string;
        postcode?: string;
    };
};

export function SetupWizardForm({ defaultWebsiteUrl }: { defaultWebsiteUrl: string }) {
    const router = useRouter();
    const [isPending, startTransition] = useTransition();
    const [error, setError] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [phone, setPhone] = useState('');
    const [whatsapp, setWhatsapp] = useState('');
    const [address, setAddress] = useState('');

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setError('');
        const formData = new FormData(event.currentTarget);
        const value = (name: string) => String(formData.get(name) ?? '').trim();
        const payload = {
            setupSecret: value('setupSecret'),
            adminName: value('adminName'),
            adminEmail: value('adminEmail'),
            adminPassword: String(formData.get('adminPassword') ?? ''),
            confirmAdminPassword: String(formData.get('confirmAdminPassword') ?? ''),
            settings: {
                brandName: value('brandName'),
                description: value('description'),
                logoUrl: value('logoUrl'),
                websiteUrl: value('websiteUrl'),
                email: value('storeEmail'),
                phone: value('phone'),
                address: value('address'),
                shippingCost: Number(value('shippingCost') || 0),
                social: {
                    facebook: value('facebook'),
                    instagram: value('instagram'),
                    twitter: value('twitter'),
                    tiktok: value('tiktok'),
                    whatsapp: value('whatsapp'),
                },
            },
        };

        startTransition(async () => {
            const result = await completeInitialSetupAction(payload);
            if (!result.success) {
                setError(result.error);
                return;
            }
            if (!result.settingsSaved) {
                setError('Your administrator account is ready, but store settings did not save. Please check Store Settings after signing in.');
            }
            router.replace('/admin');
            router.refresh();
        });
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-5">
            <section className="rounded-2xl border border-gray-200 bg-gray-50/60 p-4 sm:p-5">
                <div className="mb-4 flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-gray-700 shadow-sm"><ShieldCheck className="h-4.5 w-4.5" /></span>
                    <div><h2 className="text-sm font-semibold text-gray-900">Secure setup access</h2><p className="mt-0.5 text-xs text-gray-500">Use the SETUP_SECRET from your server environment.</p></div>
                </div>
                <label className={labelClass} htmlFor="setupSecret">One-time setup secret</label>
                <input required minLength={32} id="setupSecret" name="setupSecret" type="password" autoComplete="off" className={inputClass} placeholder="Paste your private setup secret" />
            </section>

            <section className="rounded-2xl border border-gray-200 bg-white p-4 sm:p-5">
                <div className="mb-4 flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gray-100 text-gray-700"><UserRound className="h-4.5 w-4.5" /></span>
                    <div><h2 className="text-sm font-semibold text-gray-900">Super administrator</h2><p className="mt-0.5 text-xs text-gray-500">This account will own the store administration.</p></div>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                    <div><label className={labelClass} htmlFor="adminName">Your name</label><input required minLength={2} maxLength={80} id="adminName" name="adminName" autoComplete="name" className={inputClass} placeholder="Store owner" /></div>
                    <div><label className={labelClass} htmlFor="adminEmail">Admin email</label><input required type="email" id="adminEmail" name="adminEmail" autoComplete="email" className={inputClass} placeholder="you@example.com" /></div>
                    <div className="relative"><label className={labelClass} htmlFor="adminPassword">Admin password</label><input required minLength={8} maxLength={72} id="adminPassword" name="adminPassword" type={showPassword ? 'text' : 'password'} autoComplete="new-password" className={`${inputClass} pr-12`} placeholder="8+ chars, upper/lowercase and number" /><button type="button" onClick={() => setShowPassword((value) => !value)} aria-label={showPassword ? 'Hide password' : 'Show password'} className="absolute right-1.5 top-7 flex h-8 w-9 items-center justify-center rounded-lg text-gray-500 hover:bg-gray-100">{showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}</button></div>
                    <div><label className={labelClass} htmlFor="confirmAdminPassword">Confirm password</label><input required id="confirmAdminPassword" name="confirmAdminPassword" type={showPassword ? 'text' : 'password'} autoComplete="new-password" className={inputClass} placeholder="Enter the password again" /></div>
                </div>
            </section>

            <section className="rounded-2xl border border-gray-200 bg-white p-4 sm:p-5">
                <div className="mb-4 flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gray-100 text-gray-700"><Store className="h-4.5 w-4.5" /></span>
                    <div><h2 className="text-sm font-semibold text-gray-900">Store profile</h2><p className="mt-0.5 text-xs text-gray-500">Defaults are prefilled. You can adjust them later in Store Settings.</p></div>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                    <div><label className={labelClass} htmlFor="brandName">Store name</label><input required minLength={2} maxLength={80} id="brandName" name="brandName" defaultValue="EFE Apparel" className={inputClass} /></div>
                    <div><label className={labelClass} htmlFor="websiteUrl">Website URL</label><input id="websiteUrl" name="websiteUrl" type="url" defaultValue={defaultWebsiteUrl} className={inputClass} placeholder="https://your-store.com" /></div>
                    <div className="sm:col-span-2"><label className={labelClass} htmlFor="description">Store description</label><textarea id="description" name="description" maxLength={300} rows={3} defaultValue="Modern streetwear and everyday essentials designed for comfort, confidence, and personal style." className={`${inputClass} h-auto min-h-20 py-3`} /></div>
                    <div><label className={labelClass} htmlFor="logoUrl">Logo URL <span className="font-normal text-gray-400">(optional)</span></label><input id="logoUrl" name="logoUrl" type="url" className={inputClass} placeholder="https://..." /></div>
                    <div><label className={labelClass} htmlFor="shippingCost">Default shipping cost</label><input id="shippingCost" name="shippingCost" type="number" min="0" max="1000" step="0.01" defaultValue="0" className={inputClass} /></div>
                    <div><label className={labelClass} htmlFor="storeEmail">Store contact email</label><input id="storeEmail" name="storeEmail" type="email" autoComplete="email" className={inputClass} placeholder="support@example.com" /></div>
                    <div><label className={labelClass} htmlFor="phone">Store phone</label><input id="phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" value={phone} onChange={(event) => setPhone(formatInternationalPhone(event.target.value))} className={inputClass} placeholder="+1 555 123 4567" /><p className="mt-1 text-[11px] text-gray-500">Country code, a space, then the number.</p></div>
                    <div className="sm:col-span-2"><label className={labelClass} htmlFor="address">Business address</label><BusinessAddressAutocomplete value={address} onChange={setAddress} /><p className="mt-1 text-[11px] text-gray-500">{process.env.NEXT_PUBLIC_GEOAPIFY_API_KEY ? 'Start typing and choose a suggested US address.' : 'Address suggestions need NEXT_PUBLIC_GEOAPIFY_API_KEY; you can still type the address.'}</p></div>
                </div>
            </section>

            <details className="rounded-2xl border border-gray-200 bg-white p-4 sm:p-5">
                <summary className="cursor-pointer text-sm font-semibold text-gray-800">Social links <span className="font-normal text-gray-500">(optional)</span></summary>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                    <div><label className={labelClass} htmlFor="instagram">Instagram URL</label><input id="instagram" name="instagram" type="url" className={inputClass} placeholder="https://instagram.com/yourbrand" /></div>
                    <div><label className={labelClass} htmlFor="tiktok">TikTok URL</label><input id="tiktok" name="tiktok" type="url" className={inputClass} placeholder="https://tiktok.com/@yourbrand" /></div>
                    <div><label className={labelClass} htmlFor="facebook">Facebook URL</label><input id="facebook" name="facebook" type="url" className={inputClass} placeholder="https://facebook.com/yourbrand" /></div>
                    <div><label className={labelClass} htmlFor="twitter">X / Twitter URL</label><input id="twitter" name="twitter" type="url" className={inputClass} placeholder="https://x.com/yourbrand" /></div>
                    <div><label className={labelClass} htmlFor="whatsapp">WhatsApp number</label><input id="whatsapp" name="whatsapp" type="tel" inputMode="tel" autoComplete="tel" value={whatsapp} onChange={(event) => setWhatsapp(formatInternationalPhone(event.target.value))} className={inputClass} placeholder="+1 555 123 4567" /><p className="mt-1 text-[11px] text-gray-500">Country code, a space, then the number.</p></div>
                </div>
            </details>

            {error ? <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p> : null}

            <button type="submit" disabled={isPending} className="flex h-12 w-full items-center justify-center rounded-xl bg-gray-950 px-5 text-sm font-semibold text-white transition hover:bg-gray-800 disabled:cursor-wait disabled:opacity-60">
                {isPending ? 'Preparing your store…' : 'Create store and super admin'}
            </button>
            <p className="text-center text-xs leading-5 text-gray-500">Passwords are stored securely as a one-way hash. Once completed, this setup screen is locked.</p>
        </form>
    );
}

function BusinessAddressAutocomplete({ value, onChange }: { value: string; onChange: (value: string) => void }) {
    const [suggestions, setSuggestions] = useState<AddressSuggestion[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [isOpen, setIsOpen] = useState(false);
    const selectedAddress = useRef<string | null>(null);

    useEffect(() => {
        if (selectedAddress.current === value) {
            selectedAddress.current = null;
            return;
        }
        const query = value.trim();
        const apiKey = process.env.NEXT_PUBLIC_GEOAPIFY_API_KEY;
        if (query.length < 3 || !apiKey) {
            setSuggestions([]);
            setIsOpen(false);
            setIsLoading(false);
            return;
        }

        const controller = new AbortController();
        const timer = window.setTimeout(async () => {
            setIsLoading(true);
            try {
                const params = new URLSearchParams({ text: query, filter: 'countrycode:us', limit: '5', format: 'geojson', lang: 'en', apiKey });
                const response = await fetch(`https://api.geoapify.com/v1/geocode/autocomplete?${params}`, { signal: controller.signal });
                if (!response.ok) throw new Error(`Address lookup failed (${response.status})`);
                const result = await response.json() as { features?: AddressSuggestion[] };
                setSuggestions(result.features ?? []);
                setIsOpen(Boolean(result.features?.length));
            } catch (lookupError) {
                if (!(lookupError instanceof DOMException && lookupError.name === 'AbortError')) {
                    setSuggestions([]);
                    setIsOpen(false);
                }
            } finally {
                if (!controller.signal.aborted) setIsLoading(false);
            }
        }, 350);

        return () => {
            window.clearTimeout(timer);
            controller.abort();
        };
    }, [value]);

    function chooseSuggestion(suggestion: AddressSuggestion) {
        const properties = suggestion.properties;
        const formatted = properties.formatted || properties.address_line1 || [
            [properties.housenumber, properties.street].filter(Boolean).join(' '),
            properties.city,
            properties.state,
            properties.postcode,
        ].filter(Boolean).join(', ');
        selectedAddress.current = formatted;
        onChange(formatted);
        setSuggestions([]);
        setIsOpen(false);
    }

    return (
        <div className="relative">
            <MapPin className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <input id="address" name="address" type="text" value={value} onChange={(event) => onChange(event.target.value)} onFocus={() => suggestions.length && setIsOpen(true)} onBlur={() => window.setTimeout(() => setIsOpen(false), 150)} autoComplete="street-address" aria-autocomplete="list" aria-expanded={isOpen} className={`${inputClass} pl-9 pr-20`} placeholder="Start typing a US address..." />
            {isLoading ? <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[11px] text-gray-400">Searching…</span> : null}
            {isOpen && suggestions.length > 0 ? (
                <ul className="absolute z-30 mt-2 max-h-64 w-full overflow-y-auto rounded-xl border border-gray-200 bg-white p-1 shadow-xl" role="listbox" aria-label="Business address suggestions">
                    {suggestions.map((suggestion, index) => (
                        <li key={`${suggestion.properties.formatted}-${index}`} role="option" aria-selected="false">
                            <button type="button" onMouseDown={(event) => event.preventDefault()} onClick={() => chooseSuggestion(suggestion)} className="w-full rounded-lg px-3 py-2.5 text-left text-sm text-gray-600 transition hover:bg-gray-100 hover:text-gray-900">
                                {suggestion.properties.formatted || suggestion.properties.address_line1}
                            </button>
                        </li>
                    ))}
                </ul>
            ) : null}
        </div>
    );
}
