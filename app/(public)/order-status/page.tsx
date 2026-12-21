import type { Metadata } from 'next';
import OrderStatusContent from './OrderStatusContent';

export const metadata: Metadata = {
    title: 'Track Order',
    description: 'Check your order status and details.',
    robots: {
        index: false,
        follow: false,
    },
};

export default function Page() {
    return <OrderStatusContent />;
}
