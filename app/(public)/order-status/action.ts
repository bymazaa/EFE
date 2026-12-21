'use server';

import { getOrderByIdAndEmail } from '@/services/order.service';

export async function lookupOrderStatus(orderId: string, email: string) {
    return getOrderByIdAndEmail(orderId, email);
}
