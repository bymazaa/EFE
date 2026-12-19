import { z } from 'zod';

function isAllowedImageUrl(value: string) {
    if (value.startsWith('/') && !value.startsWith('//') && !value.includes('..')) return true;
    try {
        return new URL(value).protocol === 'https:';
    } catch {
        return false;
    }
}

const imageUrlSchema = z.string().trim().min(1, 'Enter an image URL.')
    .max(2048, 'Image URL is too long.')
    .refine(isAllowedImageUrl, 'Use an HTTPS direct image link or a local path starting with /.');

const textField = (max: number, label: string) => z.string().trim().min(1, `${label} is required.`).max(max, `${label} must be ${max} characters or fewer.`);

export const homePageContentSchema = z.object({
    heroTitle: textField(140, 'Hero title'),
    heroSubtitle: textField(100, 'Hero second line'),
    heroImageUrl: imageUrlSchema,
    heroImageTitle: textField(100, 'Hero image title'),
    heroImageAlt: textField(180, 'Hero image alt text'),
    discoverTitle: textField(100, 'Discover EFE title'),
    discoverSubtitle: textField(100, 'Discover EFE subtitle'),
    discoverImageUrl: imageUrlSchema,
    discoverImageTitle: textField(120, 'Discover EFE image title'),
    discoverImageAlt: textField(180, 'Discover EFE image alt text'),
    whyTitle: textField(100, 'Why we started title'),
    whySubtitle: textField(100, 'Why we started subtitle'),
    whyImageUrl: imageUrlSchema,
    whyImageTitle: textField(120, 'Why we started image title'),
    whyImageAlt: textField(180, 'Why we started image alt text'),
});
