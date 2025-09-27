import { Router, Request, Response } from 'express';
import { products } from '../data/products';
import { ApiResponse, Product } from '../types';

const router = Router();

// GET /api/products - Fetch all products
router.get('/', (req: Request, res: Response) => {
    try {
        const response: ApiResponse<Product[]> = {
            success: true,
            data: products,
            message: 'Products fetched successfully'
        };

        res.status(200).json(response.data);
    } catch (error) {
        console.error('Error fetching products:', error);

        const response: ApiResponse<null> = {
            success: false,
            error: 'Failed to fetch products'
        };

        res.status(500).json(response);
    }
});

// GET /api/products/:id - Fetch single product
router.get('/:id', (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const product = products.find(p => p.id === id);

        if (!product) {
            const response: ApiResponse<null> = {
                success: false,
                error: 'Product not found'
            };
            return res.status(404).json(response);
        }

        const response: ApiResponse<Product> = {
            success: true,
            data: product,
            message: 'Product fetched successfully'
        };

        res.status(200).json(response.data);
    } catch (error) {
        console.error('Error fetching product:', error);

        const response: ApiResponse<null> = {
            success: false,
            error: 'Failed to fetch product'
        };

        res.status(500).json(response);
    }
});

export default router;
