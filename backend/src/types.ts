export interface Product {
    id: string;
    name: string;
    description: string;
    price: number;
    image: string;
}

export interface CartItem {
    product: Product;
    quantity: number;
}

export interface OrderDetails {
    firstName: string;
    lastName: string;
    address: string;
    items: CartItem[];
    total: number;
}

export interface ApiResponse<T> {
    success: boolean;
    data?: T;
    message?: string;
    error?: string;
}
