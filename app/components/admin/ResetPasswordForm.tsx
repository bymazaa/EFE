'use client';

import { resetPasswordAction } from '@/app/admin/reset-password/action';
import { useState, useTransition } from 'react';

import { Button } from '@/app/components/ui/Button';
import { Input } from '@/app/components/ui/Input';
import { Label } from '@/app/components/ui/Label';
import { FormError } from '@/app/components/ui/FormError';
import { Eye, EyeOff, LockKeyhole } from 'lucide-react';

import { resetPasswordSchema } from '@/lib/validation/auth.schema';
import { useRouter } from 'next/navigation';

type ResetPasswordFormProps = {
token: string;
};

type FieldErrors = {
password?: string;
confirmPassword?: string;
};

export function ResetPasswordForm({
token,
}: ResetPasswordFormProps) {
const [password, setPassword] = useState('');
const [confirmPassword, setConfirmPassword] = useState('');
const [showPassword, setShowPassword] = useState(false);
const [showConfirmPassword, setShowConfirmPassword] = useState(false);


const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
const [generalError, setGeneralError] = useState('');
const [message, setMessage] = useState('');

const [isPending, startTransition] = useTransition();
    const router=useRouter()
const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setFieldErrors({});
    setGeneralError('');
    setMessage('');

    const validation = resetPasswordSchema.safeParse({
        token,
        password,
        confirmPassword,
    });

    if (!validation.success) {
        const errors: FieldErrors = {};

        for (const issue of validation.error.issues) {
            const field = issue.path[0];

            if (
                field === 'password' &&
                !errors.password
            ) {
                errors.password = issue.message;
            }

            if (
                field === 'confirmPassword' &&
                !errors.confirmPassword
            ) {
                errors.confirmPassword = issue.message;
            }
        }

        setFieldErrors(errors);
        return;
    }

    startTransition(async () => {
        const result = await resetPasswordAction({
            token,
            password,
            confirmPassword,
        });

        if (result.success) {
            setMessage(result.message ?? 'Password reset successfully.');
            setPassword('');
            setConfirmPassword('');
            router.push("/admin/login")
            return;
        }

        if (result.fieldErrors) {
            setFieldErrors({
                password: result.fieldErrors.password?.[0],
                confirmPassword: result.fieldErrors.confirmPassword?.[0],
            });
        }

        setGeneralError(result.error);
    });
};

return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-xl shadow-gray-100 sm:p-7">
        <form
            onSubmit={handleSubmit}
            noValidate
            className="space-y-5"
        >
            <div className="mb-1 flex items-center gap-3 rounded-xl border border-gray-100 bg-gray-50 p-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white text-gray-700 shadow-sm">
                    <LockKeyhole className="h-5 w-5" />
                </span>
                <div>
                    <p className="text-sm font-semibold text-gray-900">Choose a new password</p>
                    <p className="mt-0.5 text-xs leading-5 text-gray-500">Use at least 8 characters, including uppercase, lowercase, and a number.</p>
                </div>
            </div>
            {generalError ? (
                <div
                    role="alert"
                    className="animate-[slideDown_0.25s_ease-out] rounded-md border border-status-cancelled/30 bg-status-cancelled-bg px-3.5 py-2.5 text-[13px] text-status-cancelled"
                >
                    {generalError}
                </div>
            ) : null}

            <div className="space-y-1.5">
                <Label htmlFor="password">
                    New password
                </Label>

                <div className="relative">
                <Input
                    id="password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => {
                        setPassword(e.target.value);

                        if (fieldErrors.password) {
                            setFieldErrors((prev) => ({
                                ...prev,
                                password: undefined,
                            }));
                        }
                    }}
                    autoComplete="new-password"
                    placeholder="••••••••"
                    disabled={isPending}
                    hasError={!!fieldErrors.password}
                    required
                    className="h-11 rounded-lg bg-gray-50 pr-12 focus-visible:bg-white"
                />
                <button type="button" onClick={() => setShowPassword((visible) => !visible)} aria-label={showPassword ? 'Hide password' : 'Show password'} aria-pressed={showPassword} className="absolute inset-y-0 right-0 flex w-11 items-center justify-center rounded-r-lg text-gray-500 transition hover:text-gray-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-gray-500" disabled={isPending}>
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
                </div>

                <p className="text-xs text-slate-500">Use 8–72 characters with an uppercase letter, a lowercase letter, and a number.</p>

                <FormError message={fieldErrors.password} />
            </div>

            <div className="space-y-1.5">
                <Label htmlFor="confirmPassword">
                    Confirm password
                </Label>

                <div className="relative">
                <Input
                    id="confirmPassword"
                    name="confirmPassword"
                    type={showConfirmPassword ? 'text' : 'password'}
                    value={confirmPassword}
                    onChange={(e) => {
                        setConfirmPassword(e.target.value);

                        if (fieldErrors.confirmPassword) {
                            setFieldErrors((prev) => ({
                                ...prev,
                                confirmPassword: undefined,
                            }));
                        }
                    }}
                    autoComplete="new-password"
                    placeholder="••••••••"
                    disabled={isPending}
                    hasError={!!fieldErrors.confirmPassword}
                    required
                    className="h-11 rounded-lg bg-gray-50 pr-12 focus-visible:bg-white"
                />
                <button type="button" onClick={() => setShowConfirmPassword((visible) => !visible)} aria-label={showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'} aria-pressed={showConfirmPassword} className="absolute inset-y-0 right-0 flex w-11 items-center justify-center rounded-r-lg text-gray-500 transition hover:text-gray-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-gray-500" disabled={isPending}>
                    {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
                </div>

                <FormError message={fieldErrors.confirmPassword} />
            </div>

            {message ? (
                <div
                    role="status"
                    className="rounded-md border border-green-700/20 bg-green-50 px-3.5 py-2.5 text-[13px] text-green-700"
                >
                    {message}
                </div>
            ) : null}

            <Button
                type="submit"
                size="lg"
                className="w-full cursor-pointer transition-transform active:scale-[0.98]"
                isLoading={isPending}
            >
                {isPending
                    ? 'Resetting…'
                    : 'Reset password'}
            </Button>

            <style>{`
                @keyframes slideDown {
                    from {
                        opacity: 0;
                        transform: translateY(-6px);
                    }

                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
            `}</style>
        </form>
    </div>
);
}


