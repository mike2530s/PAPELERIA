'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingCart } from 'lucide-react';
import { Product, ProductVariant } from '@/lib/types';
import { ImageCarousel } from './ImageCarousel';
import { formatPrice } from '@/lib/utils';

interface ProductDetailModalProps {
    product: Product;
    isOpen: boolean;
    onClose: () => void;
    onAddToCart: (product: Product, quantity: number, variant?: ProductVariant) => void;
}

export function ProductDetailModal({ product, isOpen, onClose, onAddToCart }: ProductDetailModalProps) {
    const handleAddVariantToCart = (variant: ProductVariant) => {
        onAddToCart(product, 1, variant);
    };

    if (!isOpen) return null;

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
                    />

                    {/* Modal */}
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 20 }}
                            transition={{ type: 'spring', damping: 25 }}
                            className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-6xl w-full max-h-[90vh] overflow-hidden"
                            onClick={(e) => e.stopPropagation()}
                        >
                            {/* Header */}
                            <div className="sticky top-0 z-10 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-6 py-4">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                                            {product.nombre}
                                        </h2>
                                        <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">
                                            {product.descripcion}
                                        </p>
                                    </div>
                                    <button
                                        onClick={onClose}
                                        className="p-2 rounded-full bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                                        aria-label="Close"
                                    >
                                        <X className="w-5 h-5 text-gray-700 dark:text-gray-300" />
                                    </button>
                                </div>
                            </div>

                            {/* Variant Cards Grid */}
                            <div className="p-6 overflow-y-auto max-h-[calc(90vh-100px)]">
                                {product.variantes && product.variantes.length > 0 ? (
                                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                        {product.variantes.map((variant, index) => (
                                            <motion.div
                                                key={variant.id}
                                                initial={{ opacity: 0, y: 20 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                transition={{ delay: index * 0.05 }}
                                                whileHover={{ y: -5 }}
                                                className="bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-700 dark:to-gray-800 rounded-xl overflow-hidden border border-gray-200 dark:border-gray-600 shadow-lg hover:shadow-xl transition-all"
                                            >
                                                {/* Image Carousel */}
                                                <ImageCarousel
                                                    images={variant.imagenes}
                                                    alt={variant.name}
                                                    className="aspect-square bg-gradient-to-br from-primary-100 to-purple-100 dark:from-primary-900/30 dark:to-purple-900/30"
                                                />

                                                {/* Variant Info */}
                                                <div className="p-4">
                                                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                                                        {variant.name}
                                                    </h3>
                                                    <p className="text-sm text-gray-600 dark:text-gray-300 mb-3 line-clamp-2">
                                                        {variant.descripcion}
                                                    </p>

                                                    <div className="flex items-center justify-between mb-3">
                                                        <span className="text-2xl font-bold text-primary-600 dark:text-primary-400">
                                                            {formatPrice(variant.precio)}
                                                        </span>
                                                        <span className="text-xs text-gray-500 dark:text-gray-400">
                                                            Stock: {variant.stock}
                                                        </span>
                                                    </div>

                                                    <motion.button
                                                        whileHover={{ scale: 1.02 }}
                                                        whileTap={{ scale: 0.98 }}
                                                        onClick={() => handleAddVariantToCart(variant)}
                                                        disabled={variant.stock === 0}
                                                        className="w-full bg-primary-600 dark:bg-primary-500 text-white py-2.5 rounded-lg hover:bg-primary-700 dark:hover:bg-primary-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2 font-medium"
                                                    >
                                                        <ShoppingCart className="w-4 h-4" />
                                                        {variant.stock === 0 ? 'Sin stock' : 'Agregar'}
                                                    </motion.button>
                                                </div>
                                            </motion.div>
                                        ))}
                                    </div>
                                ) : (
                                    <div className="text-center py-12">
                                        <p className="text-gray-500 dark:text-gray-400">
                                            No hay variantes disponibles para este producto
                                        </p>
                                    </div>
                                )}
                            </div>
                        </motion.div>
                    </div>
                </>
            )}
        </AnimatePresence>
    );
}
