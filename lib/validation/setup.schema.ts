import { z } from 'zod';
import { emailSchema } from './common.schema';
import { passwordSchema } from './auth.schema';
import { siteSettingsSchema } from './settings.schema';

export const initialSetupSchema = z.object({
    setupSecret: z.string().min(32, 'Setup secret must be at least 32 characters.').max(200),
    adminName: z.string().trim().min(2, 'Enter your name.').max(80),
    adminEmail: emailSchema,
    adminPassword: passwordSchema,
    confirmAdminPassword: z.string().min(1, 'Confirm your password.'),
    settings: siteSettingsSchema,
}).refine((values) => values.adminPassword === values.confirmAdminPassword, {
    path: ['confirmAdminPassword'],
    message: 'Passwords do not match.',
});

export type InitialSetupInput = z.infer<typeof initialSetupSchema>;
