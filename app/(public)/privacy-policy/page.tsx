import { LegalLayout, LegalSection } from '@/app/components/legal/LegalLayout';
import { LAST_UPDATED, SITE_CONTACT } from '@/lib/site-contact';
import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
    title: `Privacy Policy | ${SITE_CONTACT.brandName}`,
    description: `How ${SITE_CONTACT.brandName} collects, uses and protects your information when you shop for streetwear with us.`,
    alternates: { canonical: '/privacy-policy' },
};

const sections = [
    { id: 'overview', label: 'Overview' },
    { id: 'information-we-collect', label: 'Information we collect' },
    { id: 'how-we-use-it', label: 'How we use it' },
    { id: 'how-we-share-it', label: 'How we share it' },
    { id: 'contact-messages', label: 'Contact messages' },
    { id: 'payments', label: 'Payments' },
    { id: 'cookies', label: 'Cookies & local storage' },
    { id: 'data-retention', label: 'Data retention' },
    { id: 'your-rights', label: 'Your rights' },
    { id: 'childrens-privacy', label: "Children's privacy" },
    { id: 'changes', label: 'Changes to this policy' },
    { id: 'contact', label: 'Contact us' },
];

export default function PrivacyPolicyPage() {
    return (
        <LegalLayout
            eyebrow="Your trust matters to us"
            title="Privacy Policy"
            intro={`This policy explains how ${SITE_CONTACT.brandName} handles information when you browse, shop, or contact us.`}
            updatedDate={LAST_UPDATED}
            sections={sections}
        >
            <LegalSection id="overview" heading="Overview">
                <p>
                    {SITE_CONTACT.brandName} (&ldquo;we&rdquo;, &ldquo;us&rdquo;, or
                    &ldquo;our&rdquo;) respects your privacy. You can browse and shop
                    our streetwear collection without creating an account. EFE creates
                    modern streetwear that brings urban culture together with an upscale,
                    refined style. This policy describes the information used to operate
                    the store, fulfil orders, and respond to customer questions.
                </p>
            </LegalSection>

            <LegalSection
                id="information-we-collect"
                heading="Information we collect"
            >
                <p>When you place an order, we collect the information needed to process it:</p>

                <ul className="list-disc space-y-1 pl-5">
                    <li>Full name</li>
                    <li>Email address</li>
                    <li>Phone number</li>
                    <li>
                        Delivery address (street, city, state, ZIP code, country)
                    </li>
                    <li>
                        Order details (products, sizes, quantities and amounts)
                    </li>
                </ul>

                <p>
                    When you visit a public page, we also record your IP address,
                    approximate country or city when the hosting provider supplies it,
                    the page visited, a broad device type (mobile, tablet, or desktop),
                    the referring site when available, and the time of the request for
                    traffic analytics. This visitor data is kept for up to 30 days.
                </p>

                <p>
                    We do not require an account, and we do not collect a password or
                    store payment card numbers on our servers.
                </p>
            </LegalSection>

            <LegalSection id="contact-messages" heading="Contact messages">
                <p>
                    If you use our contact form, we receive your name, email address,
                    subject, and message so we can respond. Contact messages are sent
                    through our email delivery provider to our customer support inbox.
                </p>
            </LegalSection>

            <LegalSection id="how-we-use-it" heading="How we use it">
                <p>We use your information only to:</p>

                <ul className="list-disc space-y-1 pl-5">
                    <li>Prepare, confirm and deliver your order</li>
                    <li>Contact you about your order if needed</li>
                    <li>Keep accurate order records for accounting and support</li>
                    <li>Improve our products, collections and website</li>
                </ul>

                <p>
                    We do not use your information for automated profiling or targeted
                    advertising.
                </p>
            </LegalSection>

            <LegalSection id="how-we-share-it" heading="How we share it">
                <p>
                    We do not sell, rent or trade your personal information. We share
                    information only with service providers needed to run the store,
                    such as our hosting, email delivery, payment, and shipping providers,
                    or when disclosure is required by law. These providers handle
                    information under their own privacy terms.
                </p>
            </LegalSection>

            <LegalSection id="payments" heading="Payments">
                <p>
                    Payment methods shown at checkout are processed by the relevant
                    payment provider. We do not store full card numbers. We may retain
                    payment status and provider transaction references to manage orders,
                    support customers, and keep business records.
                </p>
            </LegalSection>

            <LegalSection id="cookies" heading="Cookies & local storage">
                <p>
                    The shopping cart uses browser local storage to remember selected
                    items, sizes, and quantities. The site also uses essential technical
                    storage needed to operate its admin session. Visitor analytics use
                    request information rather than advertising cookies; we do not use
                    this data for targeted advertising.
                </p>
            </LegalSection>

            <LegalSection id="data-retention" heading="Data retention">
                <p>
                    We keep order and customer information for as long as needed to
                    fulfil orders, comply with tax and accounting obligations, and
                    resolve any disputes. Older order records may be retained in our
                    systems as historical business records even if a product, size, or
                    collection referenced in that order is later changed or removed.
                </p>
                <p>
                    Visitor analytics records are automatically removed after 30 days.
                </p>
            </LegalSection>

            <LegalSection id="your-rights" heading="Your rights">
                <p>You can contact us at any time to:</p>

                <ul className="list-disc space-y-1 pl-5">
                    <li>Ask what information we hold about you</li>
                    <li>Request a correction to inaccurate information</li>
                    <li>
                        Request deletion of your information, where we are not legally
                        required to keep it
                    </li>
                </ul>

                <p>
                    To make a request, email us at{' '}
                    <a
                        href={`mailto:${SITE_CONTACT.email}`}
                        className="text-[#E8751A] underline underline-offset-2"
                    >
                        {SITE_CONTACT.email}
                    </a>
                    .
                </p>
            </LegalSection>

            <LegalSection id="childrens-privacy" heading="Children's privacy">
                <p>
                    Our website is not directed at children, and we do not knowingly
                    collect personal information from anyone under the age of 13.
                </p>
            </LegalSection>

            <LegalSection id="changes" heading="Changes to this policy">
                <p>
                    We may update this policy from time to time to reflect changes in
                    our practices. The &ldquo;Last updated&rdquo; date at the top of
                    this page will always show the latest revision.
                </p>
            </LegalSection>

            <LegalSection id="contact" heading="Contact us">
                <p>
                    If you have any questions about this Privacy Policy or your personal
                    information, contact us:
                </p>

                <ul className="list-none space-y-1 pl-0">
                    <li>
                        <span className="text-[#B0703A]">Email: </span>
                        <a
                            href={`mailto:${SITE_CONTACT.email}`}
                            className="text-[#E8751A] underline underline-offset-2"
                        >
                            {SITE_CONTACT.email}
                        </a>
                    </li>

                    <li>
                        <span className="text-[#B0703A]">Phone: </span>
                        <a
                            href={`tel:${SITE_CONTACT.phone}`}
                            className="text-[#4A3626]"
                        >
                            {SITE_CONTACT.phone}
                        </a>
                    </li>

                    <li>
                        <span className="text-[#B0703A]">Address: </span>
                        {SITE_CONTACT.address}
                    </li>
                </ul>

                <p className="pt-2 text-sm text-[#6B4A35]">
                    See also our{' '}
                    <Link
                        href="/terms"
                        className="text-[#E8751A] underline underline-offset-2"
                    >
                        Terms &amp; Conditions
                    </Link>
                    .
                </p>
            </LegalSection>
        </LegalLayout>
    );
}
