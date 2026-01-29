'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { ShoppingCart, Heart } from 'lucide-react';
import { formatCurrency } from '@/lib/utils';
import { useCartStore } from '@/store/cartStore';

export interface Product {
    id: string;
    productId: string;
    name: string;
    price: number;
    image: string;
    stock: number;
    category?: string;
    discount?: number;
}

interface ProductCardProps {
    product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
    const [isHovered, setIsHovered] = useState(false);
    const [isWishlisted, setIsWishlisted] = useState(false);
    const addToCart = useCartStore((state) => state.addItem);

    const stockColor =
        product.stock > 10
            ? 'text-success'
            : product.stock > 5
                ? 'text-warning'
                : 'text-error';

    const stockStatus =
        product.stock > 10
            ? 'In Stock'
            : product.stock > 0
                ? `Only ${product.stock} left`
                : 'Out of Stock';

    const handleAddToCart = (e: React.MouseEvent) => {
        e.stopPropagation();
        if (product.stock > 0) {
            addToCart({
                id: product.id,
                productId: product.productId,
                name: product.name,
                price: product.price,
                image: product.image,
            });
            // Open cart drawer for feedback
            import('@/store/uiStore').then(({ useUIStore }) => {
                useUIStore.getState().openCart();
            });
        }
    };

    const toggleWishlist = (e: React.MouseEvent) => {
        e.stopPropagation();
        setIsWishlisted(!isWishlisted);
        // TODO: Persist to backend
    };

    return (
        <motion.div
            whileHover={{ y: -8 }}
            transition={{ duration: 0.3 }}
            onHoverStart={() => setIsHovered(true)}
            onHoverEnd={() => setIsHovered(false)}
            className="h-full"
        >
            <Card glass className="overflow-hidden group cursor-pointer h-full flex flex-col">
                {/* Image Section */}
                <div className="relative aspect-square overflow-hidden rounded-lg">
                    <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />

                    {/* Discount Badge */}
                    {product.discount && (
                        <div className="absolute top-2 left-2 z-10">
                            <Badge variant="error">-{product.discount}%</Badge>
                        </div>
                    )}

                    {/* Wishlist Button */}
                    <motion.button
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{
                            opacity: isHovered || isWishlisted ? 1 : 0,
                            scale: isHovered || isWishlisted ? 1 : 0.8,
                        }}
                        onClick={toggleWishlist}
                        className="absolute top-2 right-2 z-10 p-2 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30 transition-colors"
                    >
                        <Heart
                            className={`w-5 h-5 ${isWishlisted ? 'fill-error text-error' : 'text-white'
                                }`}
                        />
                    </motion.button>

                    {/* Stock Indicator */}
                    <div className="absolute bottom-2 left-2 z-10">
                        <Badge variant={product.stock > 10 ? 'success' : product.stock > 5 ? 'warning' : 'error'}>
                            <span className="mr-1">●</span> {stockStatus}
                        </Badge>
                    </div>

                    {/* Quick Add Overlay */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: isHovered && product.stock > 0 ? 1 : 0 }}
                        className="absolute inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center"
                    >
                        <Button
                            onClick={handleAddToCart}
                            size="md"
                            className="gap-2"
                        >
                            <ShoppingCart className="w-5 h-5" />
                            Quick Add
                        </Button>
                    </motion.div>
                </div>

                {/* Content Section */}
                <div className="p-4 flex-1 flex flex-col">
                    {/* Category */}
                    {product.category && (
                        <p className="text-xs text-gray-400 uppercase tracking-wide mb-2">
                            {product.category}
                        </p>
                    )}

                    {/* Product Name */}
                    <h3 className="text-lg font-semibold text-white mb-2 line-clamp-2 flex-1">
                        {product.name}
                    </h3>

                    {/* Price and CTA */}
                    <div className="flex items-center justify-between mt-auto">
                        <div className="flex flex-col">
                            {product.discount ? (
                                <>
                                    <span className="text-sm text-gray-400 line-through">
                                        {formatCurrency(product.price)}
                                    </span>
                                    <span className="text-2xl font-bold text-primary-400">
                                        {formatCurrency(product.price * (1 - product.discount / 100))}
                                    </span>
                                </>
                            ) : (
                                <span className="text-2xl font-bold text-primary-400">
                                    {formatCurrency(product.price)}
                                </span>
                            )}
                        </div>

                        <Button
                            size="sm"
                            onClick={handleAddToCart}
                            disabled={product.stock === 0}
                            className="gap-2"
                        >
                            <ShoppingCart className="w-4 h-4" />
                        </Button>
                    </div>
                </div>
            </Card>
        </motion.div>
    );
};
