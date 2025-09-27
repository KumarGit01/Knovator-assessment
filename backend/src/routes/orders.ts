import { Router, Request, Response } from 'express';
import { OrderDetails, ApiResponse } from '../types';

const router = Router();

// Validation helper
const validateOrderDetails = (orderDetails: any): string[] => {
    const errors: string[] = [];

    if (!orderDetails.firstName || typeof orderDetails.firstName !== 'string' || orderDetails.firstName.trim().length === 0) {
        errors.push('First name is required');
    }

    if (!orderDetails.lastName || typeof orderDetails.lastName !== 'string' || orderDetails.lastName.trim().length === 0) {
        errors.push('Last name is required');
    }

    if (!orderDetails.address || typeof orderDetails.address !== 'string' || orderDetails.address.trim().length === 0) {
        errors.push('Address is required');
    }

    if (!orderDetails.items || !Array.isArray(orderDetails.items) || orderDetails.items.length === 0) {
        errors.push('Order must contain at least one item');
    }

    if (typeof orderDetails.total !== 'number' || orderDetails.total <= 0) {
        errors.push('Total must be a positive number');
    }

    return errors;
};

// POST /api/orders - Place an order
router.post('/', (req: Request, res: Response) => {
    try {
        const orderDetails: OrderDetails = req.body;

        // Validate the order details
        const validationErrors = validateOrderDetails(orderDetails);

        if (validationErrors.length > 0) {
            const response: ApiResponse<null> = {
                success: false,
                error: validationErrors.join(', ')
            };
            return res.status(400).json(response);
        }

        // Simulate order processing
        console.log('Order received:');
        console.log('Customer:', `${orderDetails.firstName} ${orderDetails.lastName}`);
        console.log('Address:', orderDetails.address);
        console.log('Items:', orderDetails.items.map(item => ({
            name: item.product.name,
            quantity: item.quantity,
            price: item.product.price,
            subtotal: item.product.price * item.quantity
        })));
        console.log('Total:', `$${orderDetails.total.toFixed(2)}`);
        console.log('Order processed at:', new Date().toISOString());
        console.log('---');

        // Generate a mock order ID
        const orderId = `ORDER-${Date.now()}-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;

        const response: ApiResponse<{ orderId: string }> = {
            success: true,
            data: { orderId },
            message: 'Order placed successfully'
        };

        res.status(201).json(response);
    } catch (error) {
        console.error('Error processing order:', error);

        const response: ApiResponse<null> = {
            success: false,
            error: 'Failed to process order'
        };

        res.status(500).json(response);
    }
});

export default router;
