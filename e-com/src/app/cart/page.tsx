'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { useCart } from '@/context/CartContext';
import { postApi } from '@/hooks/useApi';
import { OrderDetails } from '@/types';
import { TrashIcon, MinusIcon, PlusIcon } from '@heroicons/react/24/outline';
import LoadingSpinner from '@/components/LoadingSpinner';
import ErrorMessage from '@/components/ErrorMessage';

interface FormData {
    firstName: string;
    lastName: string;
    address: string;
}

const CartPage: React.FC = () => {
    const { items, total, updateQuantity, removeFromCart, clearCart } = useCart();
    const [formData, setFormData] = useState<FormData>({
        firstName: '',
        lastName: '',
        address: '',
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [orderSuccess, setOrderSuccess] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleQuantityChange = (productId: string, newQuantity: number) => {
        if (newQuantity < 0) return;
        updateQuantity(productId, newQuantity);
    };

    const handlePlaceOrder = async (e: React.FormEvent) => {
        e.preventDefault();

        if (items.length === 0) {
            setError('Your cart is empty');
            return;
        }

        if (!formData.firstName || !formData.lastName || !formData.address) {
            setError('Please fill in all required fields');
            return;
        }

        setIsSubmitting(true);
        setError(null);

        try {
            const orderDetails: OrderDetails = {
                ...formData,
                items,
                total,
            };

            await postApi('/orders', orderDetails);
            setOrderSuccess(true);
            clearCart();
            setFormData({ firstName: '', lastName: '', address: '' });
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to place order');
        } finally {
            setIsSubmitting(false);
        }
    };

    if (orderSuccess) {
        return (
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="bg-green-50 border border-green-200 rounded-md p-6 text-center">
                    <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-green-100 mb-4">
                        <svg className="h-6 w-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                    </div>
                    <h2 className="text-2xl font-bold text-green-900 mb-2">Order Placed Successfully!</h2>
                    <p className="text-green-700 mb-4">Thank you for your purchase. Your order has been placed successfully.</p>
                    <button
                        onClick={() => setOrderSuccess(false)}
                        className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-md transition-colors duration-200"
                    >
                        Continue Shopping
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-8">Shopping Cart</h1>

            {items.length === 0 ? (
                <div className="text-center py-8">
                    <p className="text-gray-500 mb-4">Your cart is empty</p>
                    <a
                        href="/"
                        className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-md inline-block transition-colors duration-200"
                    >
                        Continue Shopping
                    </a>
                </div>
            ) : (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Cart Items */}
                    <div className="lg:col-span-2">
                        <div className="bg-white rounded-lg shadow-md p-6">
                            <h2 className="text-xl font-semibold mb-6">Cart Items</h2>
                            <div className="space-y-4">
                                {items.map((item) => (
                                    <div key={item.product.id} className="flex items-center space-x-4 p-4 border rounded-lg">
                                        <div className="relative h-16 w-16 flex-shrink-0">
                                            <Image
                                                src={item.product.image}
                                                alt={item.product.name}
                                                fill
                                                className="object-cover rounded"
                                                sizes="64px"
                                            />
                                        </div>

                                        <div className="flex-grow">
                                            <h3 className="font-semibold text-gray-900">{item.product.name}</h3>
                                            <p className="text-gray-600 text-sm">${item.product.price.toFixed(2)} each</p>
                                        </div>

                                        <div className="flex items-center space-x-2">
                                            <button
                                                onClick={() => handleQuantityChange(item.product.id, item.quantity - 1)}
                                                className="p-1 rounded-md border hover:bg-gray-50"
                                            >
                                                <MinusIcon className="h-4 w-4" />
                                            </button>

                                            <span className="w-8 text-center font-medium">{item.quantity}</span>

                                            <button
                                                onClick={() => handleQuantityChange(item.product.id, item.quantity + 1)}
                                                className="p-1 rounded-md border hover:bg-gray-50"
                                            >
                                                <PlusIcon className="h-4 w-4" />
                                            </button>
                                        </div>

                                        <div className="text-right">
                                            <p className="font-semibold">${(item.product.price * item.quantity).toFixed(2)}</p>
                                            <button
                                                onClick={() => removeFromCart(item.product.id)}
                                                className="text-red-500 hover:text-red-700 mt-1"
                                            >
                                                <TrashIcon className="h-4 w-4" />
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Order Summary and Form */}
                    <div className="lg:col-span-1">
                        <div className="bg-white rounded-lg shadow-md p-6 sticky top-6">
                            <h2 className="text-xl font-semibold mb-6">Order Summary</h2>

                            <div className="border-b pb-4 mb-6">
                                <div className="flex justify-between text-xl font-bold">
                                    <span>Total: </span>
                                    <span>${total.toFixed(2)}</span>
                                </div>
                            </div>

                            <form onSubmit={handlePlaceOrder} className="space-y-4">
                                <div>
                                    <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-2">
                                        First Name *
                                    </label>
                                    <input
                                        type="text"
                                        id="firstName"
                                        name="firstName"
                                        value={formData.firstName}
                                        onChange={handleInputChange}
                                        required
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>

                                <div>
                                    <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-2">
                                        Last Name *
                                    </label>
                                    <input
                                        type="text"
                                        id="lastName"
                                        name="lastName"
                                        value={formData.lastName}
                                        onChange={handleInputChange}
                                        required
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>

                                <div>
                                    <label htmlFor="address" className="block text-sm font-medium text-gray-700 mb-2">
                                        Address *
                                    </label>
                                    <textarea
                                        id="address"
                                        name="address"
                                        value={formData.address}
                                        onChange={handleInputChange}
                                        required
                                        rows={3}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>

                                {error && (
                                    <ErrorMessage message={error} />
                                )}

                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="w-full bg-blue-500 hover:bg-blue-600 disabled:bg-gray-400 text-white py-3 px-4 rounded-md font-medium transition-colors duration-200 flex items-center justify-center"
                                >
                                    {isSubmitting ? (
                                        <>
                                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                                            Placing Order...
                                        </>
                                    ) : (
                                        'Place Order'
                                    )}
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default CartPage;
