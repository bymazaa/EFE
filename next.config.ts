import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
    async headers() {
        let contentSecurityPolicy = [
            "default-src 'self'",
            // Next.js hydrates inline bootstrap scripts; PayPal and wallet SDKs
            // require their hosted scripts. Keep external hosts explicit.
            `script-src 'self' 'unsafe-inline'${process.env.NODE_ENV === 'development' ? " 'unsafe-eval'" : ''} https://www.paypal.com https://www.paypalobjects.com https://*.paypal.com https://*.paypalobjects.com https://pay.google.com https://applepay.cdn-apple.com`,
            "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
            "font-src 'self' data: https://fonts.gstatic.com",
            "img-src 'self' data: blob: https:",
            "connect-src 'self' https://api-m.paypal.com https://api-m.sandbox.paypal.com https://www.paypal.com https://www.sandbox.paypal.com https://*.paypal.com https://*.paypalobjects.com https://pay.google.com https://*.googleapis.com https://*.google.com https://apple-pay-gateway.apple.com https://*.geoapify.com https://api.resend.com",
            "frame-src https://www.paypal.com https://*.paypal.com https://*.paypalobjects.com https://pay.google.com https://*.google.com",
            "form-action 'self' https://www.paypal.com https://*.paypal.com",
            "base-uri 'self'",
            "object-src 'none'",
            "frame-ancestors 'none'",
        ].join('; ');

        if (process.env.NODE_ENV === 'production') {
            contentSecurityPolicy += '; upgrade-insecure-requests';
        }

        const securityHeaders = [
            { key: 'Content-Security-Policy', value: contentSecurityPolicy },
            { key: 'X-Content-Type-Options', value: 'nosniff' },
            { key: 'X-Frame-Options', value: 'DENY' },
            { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
            { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=(self "https://www.paypal.com" "https://pay.google.com")' },
            { key: 'Cross-Origin-Opener-Policy', value: 'same-origin-allow-popups' },
            { key: 'Cross-Origin-Resource-Policy', value: 'same-site' },
        ];

        if (process.env.NODE_ENV === 'production') {
            securityHeaders.push({
                key: 'Strict-Transport-Security',
                value: 'max-age=63072000; includeSubDomains',
            });
        }

        return [{ source: '/:path*', headers: securityHeaders }];
    },
    images: {
        remotePatterns: [{ protocol: 'https', hostname: '**' }],
    },
};

export default nextConfig;
