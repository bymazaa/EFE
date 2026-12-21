import { z } from 'zod';

import {
    optionalEmailSchema,
    optionalHttpsUrlSchema,
    optionalInternationalPhoneSchema,
} from './common.schema';

const optionalTikTokUrlSchema = z.preprocess((value) => {
    if (typeof value !== 'string') return value;
    const input = value.trim();
    if (!input || input.startsWith('https://') || input.startsWith('http://')) return input;
    const handle = input.replace(/^@/, '');
    return /^[a-zA-Z0-9._]{2,24}$/.test(handle)
        ? `https://www.tiktok.com/@${handle}`
        : input;
}, optionalHttpsUrlSchema);

/*
 * Admin settings form + action.
 * Optional fields may be left empty ("").
 */

export const siteSettingsSchema = z.object({
    brandName: z
        .string()
        .trim()
        .transform((value) => value || 'EFE')
        .pipe(z.string().min(2, 'Brand name must be at least 2 characters').max(80, 'Brand name is too long')),

    description: z
        .string()
        .trim()
        .max(
            300,
            'Keep the description under 300 characters',
        ),

    logoUrl: optionalHttpsUrlSchema,

    address: z
        .string()
        .trim()
        .max(200, 'Address is too long'),

    websiteUrl: optionalHttpsUrlSchema,

    phone: optionalInternationalPhoneSchema,

    email: optionalEmailSchema,

    shippingCost: z
        .number()
        .min(0, 'Shipping cost cannot be negative')
        .max(1000, 'Shipping cost seems too high')
        .refine(
            (value) =>
                Math.abs(
                    value * 100 -
                        Math.round(value * 100),
                ) < 1e-6,
            'Use at most 2 decimal places',
        ),

    social: z.object({
        facebook: optionalHttpsUrlSchema,

        instagram: optionalHttpsUrlSchema,

        twitter: optionalHttpsUrlSchema,

        tiktok: optionalTikTokUrlSchema,

        whatsapp: optionalInternationalPhoneSchema,
    }),
});

export type SiteSettingsInput =
    z.infer<typeof siteSettingsSchema>;
