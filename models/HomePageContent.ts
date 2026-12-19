import { InferSchemaType, Model, Schema, model, models } from 'mongoose';

const HomePageContentSchema = new Schema(
    {
        key: { type: String, default: 'main', unique: true, immutable: true },
        heroTitle: { type: String, default: 'Streetwear,', trim: true, maxlength: 140 },
        heroSubtitle: { type: String, default: 'refined for every day.', trim: true, maxlength: 100 },
        heroImageUrl: { type: String, default: '/0445b4_9a1dd1a2896a4bda98208c9d30cebc0b~mv2.webp', trim: true, maxlength: 2048 },
        heroImageTitle: { type: String, default: 'Made for your everyday', trim: true, maxlength: 100 },
        heroImageAlt: { type: String, default: 'EFE Apparel premium streetwear jacket', trim: true, maxlength: 180 },
        discoverTitle: { type: String, default: 'More Than a Brand.', trim: true, maxlength: 100 },
        discoverSubtitle: { type: String, default: 'A Lifestyle of EXCELLENCE!', trim: true, maxlength: 100 },
        discoverImageUrl: { type: String, default: 'https://static.wixstatic.com/media/0445b4_813fb4d164b042e6b82be38d525b2747~mv2.png', trim: true, maxlength: 2048 },
        discoverImageTitle: { type: String, default: 'More Than a Brand. A Lifestyle of Excellence.', trim: true, maxlength: 120 },
        discoverImageAlt: { type: String, default: 'EFE Apparel brand and streetwear collection', trim: true, maxlength: 180 },
        whyTitle: { type: String, default: 'More than clothing.', trim: true, maxlength: 100 },
        whySubtitle: { type: String, default: 'A feeling.', trim: true, maxlength: 100 },
        whyImageUrl: { type: String, default: '/0445b4_05aad7afa7084f70abef792b88dad929~mv2.avif', trim: true, maxlength: 2048 },
        whyImageTitle: { type: String, default: 'Simple design. Everyday style.', trim: true, maxlength: 120 },
        whyImageAlt: { type: String, default: 'EFE Apparel streetwear collection', trim: true, maxlength: 180 },
    },
    { timestamps: true },
);

export type HomePageContentDocument = InferSchemaType<typeof HomePageContentSchema>;

export const HomePageContent =
    (models.HomePageContent as Model<HomePageContentDocument> | undefined) ??
    model<HomePageContentDocument>('HomePageContent', HomePageContentSchema);
