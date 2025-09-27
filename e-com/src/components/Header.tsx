'use client';

import React from 'react';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import { ShoppingCartIcon } from '@heroicons/react/24/outline';

const Header: React.FC = () => {
    const { getItemCount } = useCart();
    const itemCount = getItemCount();

    return (
        <header className="bg-white shadow-sm border-b">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    <div className="flex items-center">
                        <Link href="/" className="text-xl font-bold text-gray-900">
                            E-Commerce Store
                        </Link>
                    </div>

                    <nav className="flex items-center space-x-8">
                        <Link
                            href="/"
                            className="text-gray-500 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium"
                        >
                            Products
                        </Link>

                        <Link
                            href="/cart"
                            className="text-gray-500 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium relative flex items-center"
                        >
                            <ShoppingCartIcon className="h-6 w-6 mr-1" />
                            Cart
                            {itemCount > 0 && (
                                <span className="absolute -top-2 -right-2 bg-blue-500 text-white rounded-full h-5 w-5 flex items-center justify-center text-xs font-bold">
                                    {itemCount}
                                </span>
                            )}
                        </Link>
                    </nav>
                </div>
            </div>
        </header>
    );
};

export default Header;
