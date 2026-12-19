import { InferSchemaType, Model, Schema, model, models } from 'mongoose';

const VisitEventSchema = new Schema(
    {
        ip: { type: String, required: true, maxlength: 64, index: true },
        country: { type: String, default: 'Unknown', maxlength: 100 },
        city: { type: String, default: 'Unknown', maxlength: 100 },
        source: { type: String, default: 'Direct', maxlength: 160 },
        pagePath: { type: String, default: '/', maxlength: 300, index: true },
        deviceType: { type: String, enum: ['Mobile', 'Tablet', 'Desktop', 'Unknown'], default: 'Unknown' },
        createdAt: { type: Date, default: Date.now, expires: 60 * 60 * 24 * 30 },
    },
    { versionKey: false },
);

export type VisitEventDocument = InferSchemaType<typeof VisitEventSchema>;

export const VisitEvent =
    (models.VisitEvent as Model<VisitEventDocument>) ||
    model<VisitEventDocument>('VisitEvent', VisitEventSchema);
