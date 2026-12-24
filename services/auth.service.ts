import { connectDB } from '@/lib/mongodb';

import { Admin } from '@/models/Admin';

import {
    hashPassword,
    verifyPassword,
} from '@/lib/password';

import {
    createSession,
    destroySession,
} from '@/lib/auth';

import {
    loginSchema,
    updateProfileSchema,
    changePasswordSchema,
} from '@/lib/validation/auth.schema';

import {
    type ActionResult,
    fail,
    ok,
    validationFail,
    handleError,
} from '@/lib/action-result';
import { sendPasswordChangedEmail } from '@/lib/mail';
import { isIP } from 'node:net';

const MAX_FAILED_ATTEMPTS = 5;

const LOCK_DURATION_MS =
    20 * 60 * 1000; // 20 minutes

export type LoginMetadata = {
    ipAddress?: string;
    userAgent?: string;
};

/* ------------------------------------------------------------------
   Login / logout
------------------------------------------------------------------- */

/**
 * /admin/login
 *
 * Validates credentials, checks brute-force lock,
 * verifies account status, and creates a session.
 */
export async function login(
    data: unknown,
    metadata: LoginMetadata = {},
): Promise<ActionResult> {
    const parsed =
        loginSchema.safeParse(data);

    if (!parsed.success) {
        return validationFail(
            parsed.error,
        );
    }

    const {
        email,
        password,
    } = parsed.data;

    const invalidCredentials = () =>
        fail(
            'Invalid email or password.',
        );

    try {
        await connectDB();

        const admin =
            await Admin.findOne({
                email,
            }).select(
                '+passwordHash name email tokenVersion failedLoginAttempts lockUntil status isSuperAdmin lastLoginAt loginHistory',
            );

        if (!admin) {
            return invalidCredentials();
        }

        /* ----------------------------------------------------------
           Account status protection
        ----------------------------------------------------------- */

        if (admin.status === 'blocked') {
            return fail(
                'Your account has been blocked. Please contact the administrator.',
            );
        }

        /*
         * Only active accounts are allowed to continue.
         */
        if (admin.status !== 'active') {
            return invalidCredentials();
        }

        /* ----------------------------------------------------------
           Temporary login lock
        ----------------------------------------------------------- */

        if (
            admin.lockUntil &&
            admin.lockUntil.getTime() >
                Date.now()
        ) {
            return fail(
                'Too many failed attempts. Please try again in 20 minutes.',
            );
        }

        /*
         * Clear an expired lock before continuing.
         */
        if (
            admin.lockUntil &&
            admin.lockUntil.getTime() <=
                Date.now()
        ) {
            admin.lockUntil = null;
            admin.failedLoginAttempts = 0;

            await admin.save();
        }

        /* ----------------------------------------------------------
           Password verification
        ----------------------------------------------------------- */

        const validPassword =
            await verifyPassword(
                password,
                admin.passwordHash,
            );

        if (!validPassword) {
            const attempts =
                admin.failedLoginAttempts + 1;

            const locked =
                attempts >=
                MAX_FAILED_ATTEMPTS;

            if (locked) {
                admin.failedLoginAttempts = 0;

                admin.lockUntil =
                    new Date(
                        Date.now() +
                            LOCK_DURATION_MS,
                    );
            } else {
                admin.failedLoginAttempts =
                    attempts;

                admin.lockUntil = null;
            }

            await admin.save();

            return locked
                ? fail(
                      'Too many failed attempts. Please try again in 20 minutes.',
                  )
                : invalidCredentials();
        }

        /* ----------------------------------------------------------
           Successful login
        ----------------------------------------------------------- */

        admin.failedLoginAttempts = 0;
        admin.lockUntil = null;
        const loggedInAt = new Date();
        const userAgent = metadata.userAgent?.slice(0, 500) || 'Unknown';
        const deviceDetails = describeDevice(userAgent);
        const location = await getIpLocation(metadata.ipAddress);
        admin.lastLoginAt = loggedInAt;
        admin.loginHistory.push({
            loggedInAt,
            ipAddress: metadata.ipAddress?.slice(0, 100) || 'Unknown',
            country: location.country,
            region: location.region,
            city: location.city,
            userAgent,
            device: deviceDetails.device,
            browser: deviceDetails.browser,
            operatingSystem: deviceDetails.operatingSystem,
        });
        if (admin.loginHistory.length > 100) {
            admin.loginHistory.splice(0, admin.loginHistory.length - 100);
        }

        await admin.save();

        await createSession({
            id: admin._id.toString(),
            tokenVersion:
                admin.tokenVersion,
        });

        return ok(
            'Logged in successfully.',
        );
    } catch (error) {
        return handleError(error);
    }
}

function describeDevice(userAgent: string) {
    const browserMatch = userAgent.match(/(Edg|Edge|OPR|Opera|Chrome|CriOS|Firefox|FxiOS|Version|Safari)\/([\d.]+)/);
    const browserName = browserMatch
        ? ({ Edg: 'Microsoft Edge', Edge: 'Microsoft Edge', OPR: 'Opera', Opera: 'Opera', Chrome: 'Google Chrome', CriOS: 'Google Chrome', Firefox: 'Mozilla Firefox', FxiOS: 'Mozilla Firefox', Version: 'Safari', Safari: 'Safari' }[browserMatch[1]] ?? 'Unknown browser')
        : 'Unknown browser';
    const browser = browserMatch ? `${browserName} ${browserMatch[2].split('.')[0]}` : browserName;
    const operatingSystem = /Windows NT 10/.test(userAgent) ? 'Windows 10/11'
        : /Windows/.test(userAgent) ? 'Windows'
        : /iPhone|iPad|iPod/.test(userAgent) ? 'iOS'
        : /Android/.test(userAgent) ? 'Android'
        : /Mac OS X/.test(userAgent) ? 'macOS'
        : /Linux/.test(userAgent) ? 'Linux'
        : 'Unknown OS';
    const device = /iPad|Tablet/i.test(userAgent) ? 'Tablet'
        : /Mobile|iPhone|Android/i.test(userAgent) ? 'Mobile'
        : /Windows|Mac OS|Linux/i.test(userAgent) ? 'Desktop'
        : 'Unknown device';
    return { device, browser, operatingSystem };
}

async function getIpLocation(ipAddress?: string) {
    const unknown = { country: 'Unknown', region: 'Unknown', city: 'Unknown' };
    const ip = ipAddress?.trim();
    const privateIpv4 = /^(127\.|10\.|192\.168\.|169\.254\.|172\.(1[6-9]|2\d|3[01])\.)/.test(ip ?? '');
    const privateIpv6 = /^(::1|fc|fd|fe[89ab])/i.test(ip ?? '');
    if (!ip || isIP(ip) === 0 || privateIpv4 || privateIpv6) {
        return unknown;
    }
    try {
        const response = await fetch(`https://ipwho.is/${encodeURIComponent(ip)}?fields=success,country,region,city`, {
            signal: AbortSignal.timeout(1500),
            cache: 'no-store',
        });
        if (!response.ok) return unknown;
        const result = await response.json() as { success?: boolean; country?: string; region?: string; city?: string };
        if (!result.success) return unknown;
        return {
            country: result.country || 'Unknown',
            region: result.region || 'Unknown',
            city: result.city || 'Unknown',
        };
    } catch {
        return unknown;
    }
}

/**
 * /admin/logout
 */
export async function logout(): Promise<ActionResult> {
    try {
        await destroySession();

        return ok(
            'Logged out successfully.',
        );
    } catch (error) {
        return handleError(error);
    }
}

/* ------------------------------------------------------------------
   Account management
------------------------------------------------------------------- */

/**
 * /admin/account
 *
 * Update the current admin name.
 *
 * Important:
 * The caller should pass the authenticated
 * admin's email from the server-side action.
 */
export async function updateProfile(
    adminEmail: string,
    data: unknown,
): Promise<ActionResult> {
    const parsed =
        updateProfileSchema.safeParse(
            data,
        );

    if (!parsed.success) {
        return validationFail(
            parsed.error,
        );
    }

    try {
        await connectDB();

        const admin =
            await Admin.findOne({
                email: adminEmail,
            }).select(
                'name email status isSuperAdmin',
            );

        if (!admin) {
            return fail(
                'Account not found.',
            );
        }

        /* ----------------------------------------------------------
           Account protection
        ----------------------------------------------------------- */

        if (
            admin.status !== 'active'
        ) {
            return fail(
                'This account is not active.',
            );
        }

        const newName =
            parsed.data.name.trim();

        const currentName =
            admin.name.trim();

        if (newName === currentName) {
            return fail(
                'No changes were made.',
            );
        }

        await Admin.updateOne(
            {
                _id: admin._id,
                status: 'active',
            },
            {
                $set: {
                    name: newName,
                },
            },
            {
                runValidators: true,
            },
        );

        return ok(
            'Profile updated successfully.',
        );
    } catch (error) {
        return handleError(error);
    }
}

/**
 * /admin/account
 *
 * Change password.
 *
 * Requires the current password.
 * Changing password increments tokenVersion,
 * invalidating old sessions.
 */
export async function changePassword(
    adminEmail: string,
    data: unknown,
): Promise<ActionResult> {
    const parsed =
        changePasswordSchema.safeParse(data);

    if (!parsed.success) {
        return validationFail(
            parsed.error,
        );
    }

    try {
        await connectDB();

        const admin =
            await Admin.findOne({
                email: adminEmail,
            }).select(
                '+passwordHash tokenVersion failedLoginAttempts lockUntil status isSuperAdmin',
            );

        if (!admin) {
            return fail(
                'Account not found.',
            );
        }

        /* ----------------------------------------------------------
         * Account protection
         * ---------------------------------------------------------- */
        if (admin.status !== 'active') {
            return fail(
                'This account is not active.',
            );
        }

        /* ----------------------------------------------------------
         * Current password
         * ---------------------------------------------------------- */
        const validCurrent =
            await verifyPassword(
                parsed.data.currentPassword,
                admin.passwordHash,
            );

        if (!validCurrent) {
            return fail(
                'Current password is incorrect.',
                {
                    currentPassword: [
                        'Current password is incorrect.',
                    ],
                },
            );
        }

        /* ----------------------------------------------------------
         * Password update
         * ---------------------------------------------------------- */
        admin.passwordHash =
            await hashPassword(
                parsed.data.newPassword,
            );

        /*
         * Invalidates all old JWT/session tokens.
         */
        admin.tokenVersion += 1;

        /*
         * Reset brute-force state.
         */
        admin.failedLoginAttempts = 0;
        admin.lockUntil = null;

        /*
         * Clear any existing password-reset
         * state if present.
         */
        admin.resetPasswordTokenHash = null;
        admin.resetPasswordTokenExpiresAt = null;

        await admin.save();

        /* ----------------------------------------------------------
         * Password changed email
         * ---------------------------------------------------------- */
        try {
            await sendPasswordChangedEmail({
                email: admin.email,
                name: admin.name,
            });
        } catch (error) {
            /*
             * Email failure should not undo a successful
             * password change.
             */
            console.error(
                'Failed to send password changed email:',
                error,
            );
        }

        /*
         * Destroy current session too.
         * User must log in again.
         */
        await destroySession();

        return ok(
            'Password changed successfully. Please log in again.',
        );
    } catch (error) {
        return handleError(error);
    }
}
