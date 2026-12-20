
'use client';

import { Mail, Phone, User } from 'lucide-react';

interface ContactInfo {
    name: string;
    email: string;
    phone: string;
}

interface ContactErrors {
    name?: string;
    email?: string;
    phone?: string;
}

interface ContactInformationProps {
    value: ContactInfo;
    onChange: (value: ContactInfo) => void;
    errors?: ContactErrors;
}

const inputClass = (error?: string) =>
    `w-full rounded-2xl border bg-[#f9fafb] py-3 pl-10 pr-4 text-sm text-[#3b2419] outline-none transition placeholder:text-gray-400 sm:text-base ${
        error
            ? 'border-red-300 focus:border-red-400 focus:ring-4 focus:ring-red-100'
            : 'border-gray-200 focus:border-gray-500 focus:ring-4 focus:ring-gray-200'
    }`;

export function ContactInformation({
    value,
    onChange,
    errors,
}: ContactInformationProps) {
    const updateField = (
        field: keyof ContactInfo,
        fieldValue: string,
    ) => {
        onChange({
            ...value,
            [field]: fieldValue,
        });
    };

    const phoneNumber = value.phone.replace(/^\+1\s*/, '');

    const updatePhoneNumber = (input: string) => {
        let digits = input.replace(/\D/g, '');

        // Allow pasting a complete +1 number while keeping the country code fixed.
        if (digits.length === 11 && digits.startsWith('1')) {
            digits = digits.slice(1);
        }

        digits = digits.slice(0, 10);

        const formattedNumber = [
            digits.slice(0, 3),
            digits.slice(3, 6),
            digits.slice(6, 10),
        ]
            .filter(Boolean)
            .join(' ');

        updateField('phone', formattedNumber ? `+1 ${formattedNumber}` : '');
    };

    return (
        <section className="w-full rounded-2xl border border-gray-200 bg-white p-5 shadow-2xl shadow-gray-100 sm:p-6">
            <div className="mb-5 sm:mb-6">
                <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-chocolate-muted">Step 1</p>
                <h2 className="storefront-title font-sans text-xl font-semibold tracking-tight text-chocolate sm:text-2xl">
                    Contact Information
                </h2>

                <p className="mt-1.5 max-w-xl text-sm leading-6 text-gray-500">
                    We&apos;ll use these details to contact
                    you about your order.
                </p>
            </div>

            <div className="space-y-4 sm:space-y-5">
                {/* Name */}
                <div>
                    <label className="mb-2 block text-sm font-medium text-gray-700">
                        Full Name
                    </label>

                    <div className="relative">
                        <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />

                        <input
                            type="text"
                            value={value.name}
                            onChange={(e) =>
                                updateField(
                                    'name',
                                    e.target.value,
                                )
                            }
                            placeholder="Your full name"
                            autoComplete="name"
                            className={inputClass(
                                errors?.name,
                            )}
                        />
                    </div>

                    {errors?.name && (
                        <p className="mt-1.5 text-xs leading-5 text-red-500">
                            {errors.name}
                        </p>
                    )}
                </div>

                {/* Email */}
                <div>
                    <label className="mb-2 block text-sm font-medium text-gray-700">
                        Email Address
                    </label>

                    <div className="relative">
                        <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />

                        <input
                            type="email"
                            value={value.email}
                            onChange={(e) =>
                                updateField(
                                    'email',
                                    e.target.value,
                                )
                            }
                            placeholder="you@example.com"
                            autoComplete="email"
                            inputMode="email"
                            className={inputClass(
                                errors?.email,
                            )}
                        />
                    </div>

                    {errors?.email && (
                        <p className="mt-1.5 text-xs leading-5 text-red-500">
                            {errors.email}
                        </p>
                    )}
                </div>

                {/* Phone */}
                <div>
                    <label className="mb-2 block text-sm font-medium text-gray-700">
                        Phone Number
                    </label>

                    <div className="relative">
                        <Phone className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />

                        <span
                            aria-hidden="true"
                            className="absolute left-10 top-1/2 -translate-y-1/2 border-r border-gray-300 pr-2 text-sm font-medium text-gray-700"
                        >
                            +1
                        </span>

                        <input
                            type="tel"
                            value={phoneNumber}
                            onChange={(e) =>
                                updatePhoneNumber(e.target.value)
                            }
                            placeholder="212 555 1234"
                            autoComplete="tel"
                            inputMode="tel"
                            maxLength={12}
                            aria-label="US phone number"
                            aria-invalid={Boolean(errors?.phone)}
                            aria-describedby={errors?.phone ? 'checkout-phone-error' : 'checkout-phone-hint'}
                            className={`${inputClass(errors?.phone)} pl-[4.5rem]`}
                        />
                    </div>

                    {errors?.phone && (
                        <p id="checkout-phone-error" className="mt-1.5 text-xs leading-5 text-red-500">
                            {errors.phone}
                        </p>
                    )}

                    <p id="checkout-phone-hint" className="mt-1.5 text-xs leading-5 text-gray-500">
                        Country code +1 is fixed. Enter your 10-digit US number.
                    </p>
                </div>
            </div>
        </section>
    );
}


