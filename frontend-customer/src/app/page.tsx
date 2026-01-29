'use client';

import React from 'react';
import { ProductCard, type Product } from '@/components/features/ProductCard';
import { Button } from '@/components/ui/Button';
import { Card, CardContent } from '@/components/ui/Card';
import { Search, ShoppingCart, User, Sparkles } from 'lucide-react';
import { useCartStore } from '@/store/cartStore';
import { useUIStore } from '@/store/uiStore';
import { motion } from 'framer-motion';

// Mock data - In production, this would come from your API
const mockProducts: Product[] = [
  {
    id: '1',
    productId: 'PROD001',
    name: 'Wireless Premium Headphones',
    price: 299.99,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop',
    stock: 15,
    category: 'Audio',
    discount: 15,
  },
  {
    id: '2',
    productId: 'PROD002',
    name: 'Smart Watch Pro Series 8',
    price: 399.99,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&h=500&fit=crop',
    stock: 8,
    category: 'Wearables',
  },
  {
    id: '3',
    productId: 'PROD003',
    name: 'Mechanical Gaming Keyboard',
    price: 149.99,
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500&h=500&fit=crop',
    stock: 23,
    category: 'Accessories',
  },
  {
    id: '4',
    productId: 'PROD004',
    name: 'Portable Bluetooth Speaker',
    price: 89.99,
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500&h=500&fit=crop',
    stock: 4,
    category: 'Audio',
    discount: 20,
  },
  {
    id: '5',
    productId: 'PROD005',
    name: '4K Webcam with AI Tracking',
    price: 199.99,
    image: 'https://images.unsplash.com/photo-1597075933405-77adc3d455a1?w=500&h=500&fit=crop',
    stock: 12,
    category: 'Electronics',
  },
  {
    id: '6',
    productId: 'PROD006',
    name: 'Wireless Mouse Ergonomic',
    price: 49.99,
    image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500&h=500&fit=crop',
    stock: 31,
    category: 'Accessories',
  },
  {
    id: '7',
    productId: 'PROD007',
    name: 'USB-C Hub 7-in-1',
    price: 79.99,
    image: 'https://images.unsplash.com/photo-1625948515291-69613efd103f?w=500&h=500&fit=crop',
    stock: 18,
    category: 'Accessories',
  },
  {
    id: '8',
    productId: 'PROD008',
    name: 'Laptop Stand Aluminum',
    price: 59.99,
    image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500&h=500&fit=crop',
    stock: 25,
    category: 'Accessories',
    discount: 10,
  },
];

export default function HomePage() {
  const totalItems = useCartStore((state) => state.getTotalItems());

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="sticky top-0 z-50 backdrop-blur-lg bg-gray-900/80 border-b border-white/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <Sparkles className="w-8 h-8 text-primary-400" />
              <h1 className="text-2xl font-bold text-gradient">VALERIX</h1>
            </div>

            {/* Search Bar */}
            <div className="hidden md:flex flex-1 max-w-2xl mx-8">
              <div className="relative w-full">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search products..."
                  className="w-full h-12 pl-12 pr-4 rounded-lg bg-white/5 border border-white/10 text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-4">
              <button className="p-2 hover:bg-white/10 rounded-lg transition-colors">
                <User className="w-6 h-6 text-gray-300" />
              </button>
              <button
                onClick={() => useUIStore.getState().openCart()}
                className="relative p-2 hover:bg-white/10 rounded-lg transition-colors"
              >
                <ShoppingCart className="w-6 h-6 text-gray-300" />
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-error rounded-full text-xs flex items-center justify-center font-bold">
                    {totalItems}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-20">
        <div className="absolute inset-0 bg-gradient-to-r from-primary-900/20 to-secondary-600/20" />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h2 className="text-5xl md:text-7xl font-bold mb-6">
              <span className="text-gradient">Premium Tech</span>
              <br />
              <span className="text-white">For Modern Life</span>
            </h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Discover cutting-edge electronics and accessories. Free shipping on orders over $50.
            </p>
            <div className="flex gap-4 justify-center">
              <Button size="lg">Shop Now</Button>
              <Button size="lg" variant="secondary">
                View Deals
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="py-16 container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {['Audio', 'Wearables', 'Accessories', 'Electronics'].map((category, idx) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
            >
              <Card glass className="text-center cursor-pointer hover:scale-105 transition-transform">
                <CardContent className="py-8">
                  <h3 className="text-xl font-semibold">{category}</h3>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Product Grid */}
      <section className="py-16 container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold text-white">Featured Products</h2>
          <Button variant="ghost">View All →</Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {mockProducts.map((product, idx) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-12 mt-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-gray-400">
            <p>© 2026 Valerix. All rights reserved.</p>
            <p className="mt-2 text-sm">Built with Next.js & Tailwind CSS</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
