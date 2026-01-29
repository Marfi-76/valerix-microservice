'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Minus, Plus, Trash2, ArrowRight, ShoppingBag } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { useCartStore } from '@/store/cartStore';
import { useUIStore } from '@/store/uiStore';
import { formatCurrency } from '@/lib/utils';
import { orderService } from '@/lib/api/orderService';
import Image from 'next/image';

export const CartDrawer: React.FC = () => {
    const { items, removeItem, updateQuantity, getTotalPrice, clearCart } = useCartStore();
    const { isCartOpen, closeCart } = useUIStore();
    const [isCheckingOut, setIsCheckingOut] = useState(false);
    const [orderStatus, setOrderStatus] = useState<'idle' | 'processing' | 'success' | 'error'>('idle');

    const handleCheckout = async () => {
        if (items.length === 0) return;

        setIsCheckingOut(true);
        setOrderStatus('processing');

        try {
            // Create order DTO
            const orderData = {
                customerId: 'CUST001', // Mock customer ID
                items: items.map(item => ({
                    productId: item.productId,
                    quantity: item.quantity,
                    price: item.price
                }))
            };

            await orderService.createOrder(orderData);

            setOrderStatus('success');
            setTimeout(() => {
                clearCart();
                closeCart();
                setOrderStatus('idle');
                alert('Order placed successfully!');
            }, 2000);
        } catch (error) {
            console.error('Checkout failed:', error);
            setOrderStatus('error');
            alert('Failed to place order. Please try again.');
        } finally {
            setIsCheckingOut(false);
        }
    };

    return (
        <AnimatePresence>
            {isCartOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={closeCart}
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
                    />

                    {/* Drawer */}
                    <motion.div
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                        className="fixed inset-y-0 right-0 z-50 w-full max-w-md bg-gray-900 border-l border-white/10 shadow-2xl flex flex-col"
                    >
                        {/* Header */}
                        <div className="flex items-center justify-between p-6 border-b border-white/10">
                            <h2 className="text-xl font-bold text-white flex items-center gap-2">
                                <ShoppingBag className="w-5 h-5 text-primary-400" />
                                Your Cart
                                <span className="text-sm font-normal text-gray-400 ml-2">
                                    ({items.length} items)
                                </span>
                            </h2>
                            <button
                                onClick={closeCart}
                                className="p-2 hover:bg-white/10 rounded-full transition-colors text-gray-400 hover:text-white"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        {/* Items */}
                        <div className="flex-1 overflow-y-auto p-6 scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent">
                            {items.length === 0 ? (
                                <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                                    <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center">
                                        <ShoppingBag className="w-8 h-8 text-gray-500" />
                                    </div>
                                    <div>
                                        <p className="text-lg font-medium text-white mb-1">Your cart is empty</p>
                                        <p className="text-gray-400">Looks like you haven't added anything yet.</p>
                                    </div>
                                    <Button onClick={closeCart} variant="secondary" className="mt-4">
                                        Start Shopping
                                    </Button>
                                </div>
                            ) : (
                                <div className="space-y-6">
                                    {items.map((item) => (
                                        <div key={item.id} className="flex gap-4 group">
                                            {/* Product Image */}
                                            <div className="relative w-20 h-20 rounded-lg overflow-hidden bg-white/5 border border-white/10 flex-shrink-0">
                                                <Image
                                                    src={item.image}
                                                    alt={item.name}
                                                    fill
                                                    className="object-cover"
                                                />
                                            </div>

                                            {/* Details */}
                                            <div className="flex-1 flex flex-col justify-between">
                                                <div>
                                                    <h3 className="font-medium text-white line-clamp-1">{item.name}</h3>
                                                    <p className="text-primary-400 font-bold mt-1">
                                                        {formatCurrency(item.price)}
                                                    </p>
                                                </div>

                                                <div className="flex items-center justify-between">
                                                    {/* Quantity Controls */}
                                                    <div className="flex items-center gap-3 bg-white/5 rounded-lg p-1">
                                                        <button
                                                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                            className="p-1 hover:bg-white/10 rounded text-gray-400 hover:text-white transition-colors"
                                                            disabled={item.quantity <= 1}
                                                        >
                                                            <Minus className="w-3 h-3" />
                                                        </button>
                                                        <span className="text-sm font-medium w-4 text-center">
                                                            {item.quantity}
                                                        </span>
                                                        <button
                                                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                            className="p-1 hover:bg-white/10 rounded text-gray-400 hover:text-white transition-colors"
                                                        >
                                                            <Plus className="w-3 h-3" />
                                                        </button>
                                                    </div>

                                                    {/* Remove Button */}
                                                    <button
                                                        onClick={() => removeItem(item.id)}
                                                        className="text-gray-500 hover:text-error transition-colors p-2"
                                                        title="Remove item"
                                                    >
                                                        <Trash2 className="w-4 h-4" />
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Footer */}
                        {items.length > 0 && (
                            <div className="p-6 border-t border-white/10 bg-gray-900/95 backdrop-blur">
                                <div className="space-y-3 mb-6">
                                    <div className="flex items-center justify-between text-gray-400">
                                        <span>Subtotal</span>
                                        <span>{formatCurrency(getTotalPrice())}</span>
                                    </div>
                                    <div className="flex items-center justify-between text-gray-400">
                                        <span>Shipping</span>
                                        <span className="text-success">Free</span>
                                    </div>
                                    <div className="flex items-center justify-between text-xl font-bold text-white pt-3 border-t border-white/10">
                                        <span>Total</span>
                                        <span>{formatCurrency(getTotalPrice())}</span>
                                    </div>
                                </div>

                                <Button
                                    onClick={handleCheckout}
                                    disabled={isCheckingOut || orderStatus === 'success'}
                                    className="w-full h-12 text-lg font-bold"
                                >
                                    {isCheckingOut ? (
                                        <span className="flex items-center gap-2">
                                            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                            Processing...
                                        </span>
                                    ) : orderStatus === 'success' ? (
                                        'Order Placed!'
                                    ) : (
                                        <span className="flex items-center gap-2">
                                            Checkout
                                            <ArrowRight className="w-5 h-5" />
                                        </span>
                                    )}
                                </Button>
                            </div>
                        )}
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};
