import { LegalLayout, LegalSection } from '@/app/components/legal/LegalLayout';
import { LAST_UPDATED, SITE_CONTACT } from '@/lib/site-contact';
import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
    title: `Terms & Conditions | ${SITE_CONTACT.brandName}`,
    description: `The terms that apply when you order streetwear products from ${SITE_CONTACT.brandName}.`,
    alternates: { canonical: '/terms' },
};

const sections = [
    { id: 'overview', label: 'Overview' },
    { id: 'orders', label: 'Orders' },
    { id: 'pricing', label: 'Pricing' },
    { id: 'promotions', label: 'Promotions' },
    { id: 'payment', label: 'Payment' },
    { id: 'shipping', label: 'Shipping & delivery' },
    { id: 'cancellations', label: 'Cancellations & changes' },
    { id: 'product-care', label: 'Product care' },
    { id: 'website-use', label: 'Use of this website' },
    { id: 'liability', label: 'Liability' },
    { id: 'changes', label: 'Changes to these terms' },
    { id: 'contact', label: 'Contact us' },
];

export default function TermsPage() {
    return (
        <LegalLayout
            eyebrow="Please read before ordering"
            title="Terms & Conditions"
            intro={`These terms explain how orders, payments, promotions, and delivery work when you shop with ${SITE_CONTACT.brandName}.`}
            updatedDate={LAST_UPDATED}
            sections={sections}
        >
            <LegalSection id="overview" heading="Overview">
                <p>
                    By placing an order on this website, you agree to the terms below.
                    If you do not agree with any part of these terms, please do not
                    place an order.
                </p>
            </LegalSection>

            <LegalSection id="orders" heading="Orders">
                <p>
                    You do not need to create an account to order. To place an order,
                    you provide your name, email, phone number and delivery address,
                    review your order, and confirm it. Once submitted, we verify the
                    order on our end (including the product, size and price) before it
                    is confirmed.
                </p>

                <p>
                    We may cancel an order if a listing or price contains an error, we
                    identify suspected fraud, or we cannot fulfil the order. If payment
                    has already been collected for a cancelled order, we will arrange a
                    refund through the original payment provider.
                </p>
            </LegalSection>

            <LegalSection id="promotions" heading="Promotions">
                <p>
                    Discounts and offers, including bundle offers such as a free
                    sweatshirt with an eligible jacket, apply only to the products and
                    conditions shown on the relevant product page or at checkout.
                    Offers depend on availability, may have size or quantity limits,
                    and cannot be combined unless the offer says otherwise. The final
                    price shown at checkout is the price for your order.
                </p>
            </LegalSection>

            <LegalSection id="pricing" heading="Pricing">
                <p>
                    All prices are shown in US Dollars (USD) and are calculated on our
                    server at the time of order, based on the current listed price of
                    each product. Any discounted or &ldquo;original&rdquo; price shown
                    is for comparison only.
                </p>

                <p>
                    While we try to keep pricing accurate, occasional errors may occur.
                    If a pricing error is discovered before your order is confirmed,
                    we will contact you before proceeding.
                </p>
            </LegalSection>

            <LegalSection id="payment" heading="Payment">
                <p>
                    Available payment methods are shown during checkout and may include
                    PayPal and other supported payment options. Payments are handled by
                    the selected provider under its terms. We receive payment status
                    and transaction references, but do not store full payment card
                    details on our servers.
                </p>
            </LegalSection>

            <LegalSection id="shipping" heading="Shipping & delivery">
                <p>
                    We currently accept delivery addresses in the United States.
                    Delivery times are estimates and are not guaranteed. Applicable
                    shipping costs are shown during checkout before you place your
                    order. Please check your address and contact details carefully.
                </p>
            </LegalSection>

            <LegalSection id="cancellations" heading="Cancellations & changes">
                <p>
                    If you need to cancel or change an order, contact us as soon as
                    possible. We can usually accommodate changes while an order is
                    still &ldquo;Pending&rdquo;, but cannot guarantee changes once an
                    order has been confirmed for delivery.
                </p>
            </LegalSection>

            <LegalSection id="product-care" heading="Product care">
                <p>
                    Our streetwear products should be cared for according to the care
                    instructions provided with each product. Following the recommended
                    washing, drying and storage instructions helps maintain the
                    quality, fit and appearance of your clothing. We are not
                    responsible for damage resulting from improper care or use.
                </p>
            </LegalSection>

            <LegalSection id="website-use" heading="Use of this website">
                <p>
                    You agree to use this website only for lawful purposes, and not to
                    attempt to disrupt its normal operation, access data you are not
                    authorized to access, or submit false information when placing an
                    order.
                </p>
            </LegalSection>

            <LegalSection id="liability" heading="Liability">
                <p>
                    To the fullest extent permitted by law, {SITE_CONTACT.brandName}
                    is not liable for any indirect or consequential loss arising from
                    the use of this website or the purchase of our products. Nothing in
                    these terms limits any right you have under applicable consumer
                    protection law that cannot be excluded.
                </p>
            </LegalSection>

            <LegalSection id="changes" heading="Changes to these terms">
                <p>
                    We may update these terms from time to time. The
                    &ldquo;Last updated&rdquo; date at the top of this page reflects
                    the latest revision. Continuing to use the website after changes
                    are posted means you accept the updated terms.
                </p>
            </LegalSection>

            <LegalSection id="contact" heading="Contact us">
                <p>Questions about these terms? Reach us at:</p>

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
                        href="/privacy-policy"
                        className="text-[#E8751A] underline underline-offset-2"
                    >
                        Privacy Policy
                    </Link>
                    .
                </p>
            </LegalSection>
        </LegalLayout>
    );
}
