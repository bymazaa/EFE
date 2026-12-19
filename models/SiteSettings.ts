import { Schema, model, models, Model, InferSchemaType } from 'mongoose';

// Singleton: only ONE document exists (key = "main").
// Read/update with: SiteSettings.findOne({ key: "main" })
const siteSettingsSchema = new Schema(
    {
        key: { type: String, default: 'main', unique: true, immutable: true },

        brandName: { type: String, required: true, trim: true },
        description: { type: String, default: '', trim: true }, // used for SEO meta description
        logoUrl: { type: String, default: '', trim: true }, // URL only, no upload
        address: { type: String, default: '', trim: true },
        websiteUrl: { type: String, default: '', trim: true },
        phone: { type: String, default: '', trim: true },
        email: { type: String, default: '', trim: true, lowercase: true },

        social: {
            facebook: { type: String, default: '', trim: true },
            instagram: { type: String, default: '', trim: true },
            whatsapp: { type: String, default: '', trim: true },
            twitter: { type: String, default: '', trim: true },
            tiktok: { type: String, default: '', trim: true },
        },
        shippingCost: { type: Number, default: 0, min: 0 },
    },
    { timestamps: true },
);

export type SiteSettingsDB = InferSchemaType<typeof siteSettingsSchema>;

const cachedSiteSettingsModel = models.SiteSettings as
    | Model<SiteSettingsDB>
    | undefined;

// Next dev keeps compiled Mongoose models across hot reloads. If the settings
// schema gains a field, discard the stale model so strict updates preserve it.
if (
    cachedSiteSettingsModel &&
    !cachedSiteSettingsModel.schema.path('social.tiktok')
) {
    delete models.SiteSettings;
}

export const SiteSettings =
    (models.SiteSettings as Model<SiteSettingsDB>) ||
    model<SiteSettingsDB>('SiteSettings', siteSettingsSchema);
