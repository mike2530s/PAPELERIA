// app/productos/page.tsx
'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { ShoppingCart, Filter, ArrowLeft, Plus, Minus } from 'lucide-react';
import { Product, CartItem, ProductVariant } from '@/lib/types';
import { formatPrice } from '@/lib/utils';
import { ThemeToggle } from '@/components/theme-toggle';
import { ProductDetailModal } from '@/components/ProductDetailModal';

// Productos de ejemplo
const mockProducts: Product[] = [
  {
    id: '1',
    nombre: 'Cuadernos Profesionales',
    descripcion: 'Diferentes marcas y modelos de cuadernos',
    precio: 45,
    categoria: 'libretas',
    imagenes: ['📓', '📔', '📕', '📗'],
    imagenUrl: '📓',
    stock: 25,
    destacado: true,
    variantes: [
      {
        id: 'scribe',
        name: 'Scribe 100 hojas',
        descripcion: 'Cuaderno profesional cuadrícula, pasta dura',
        imagenes: ['📕', '📔', '📓'],
        precio: 45,
        stock: 20
      },
      {
        id: 'norma',
        name: 'Norma 200 hojas',
        descripcion: 'Cuaderno profesional rayado, espiral',
        imagenes: ['📘', '📙', '📗'],
        precio: 50,
        stock: 15
      },
      {
        id: 'oxford',
        name: 'Oxford Profesional',
        descripcion: 'Cuaderno premium cuadrícula, 100 hojas',
        imagenes: ['📗', '📘', '📙'],
        precio: 65,
        stock: 10
      },
      {
        id: 'kiut',
        name: 'Kiut Espiral',
        descripcion: 'Cuaderno económico rayado, 80 hojas',
        imagenes: ['📙', '📗', '📘'],
        precio: 40,
        stock: 25
      },
      {
        id: 'tops',
        name: 'Tops Ejecutivo',
        descripcion: 'Cuaderno ejecutivo cuadrícula, 150 hojas',
        imagenes: ['📔', '📕', '📓'],
        precio: 55,
        stock: 12
      },
    ],
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '2',
    nombre: 'Cajas de Colores',
    descripcion: 'Diferentes marcas de colores de madera',
    precio: 85,
    categoria: 'utiles',
    imagenes: ['✏️', '🖍️', '🖊️'],
    imagenUrl: '✏️',
    stock: 15,
    destacado: false,
    variantes: [
      {
        id: 'prismacolor',
        name: 'Prismacolor 24 pzas',
        descripcion: 'Colores profesionales de alta calidad',
        imagenes: ['🎨', '✏️', '🖍️'],
        precio: 120,
        stock: 8
      },
      {
        id: 'faber',
        name: 'Faber-Castell 36 pzas',
        descripcion: 'Colores escolares premium',
        imagenes: ['🖍️', '✏️', '🎨'],
        precio: 95,
        stock: 12
      },
      {
        id: 'crayola',
        name: 'Crayola 24 pzas',
        descripcion: 'Colores escolares clásicos',
        imagenes: ['✏️', '🖍️', '🎨'],
        precio: 65,
        stock: 20
      },
    ],
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '3',
    nombre: 'Pegamento',
    descripcion: 'Diferentes tipos y marcas de pegamento',
    precio: 25,
    categoria: 'utiles',
    imagenes: ['📌', '📍'],
    imagenUrl: '📌',
    stock: 40,
    destacado: false,
    variantes: [
      {
        id: 'resistol',
        name: 'Resistol Blanco 120ml',
        descripcion: 'Pegamento blanco escolar lavable',
        imagenes: ['📌', '📍'],
        precio: 25,
        stock: 30
      },
      {
        id: 'kola-loka',
        name: 'Kola Loka 250ml',
        descripcion: 'Pegamento blanco extra fuerte',
        imagenes: ['📍', '📌'],
        precio: 35,
        stock: 20
      },
    ],
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '4',
    nombre: 'Impresión B/N',
    descripcion: 'Hoja tamaño carta, alta calidad',
    precio: 2,
    categoria: 'impresiones',
    imagenes: ['🖨️', '📄', '📃'],
    imagenUrl: '🖨️',
    stock: 1000,
    destacado: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '5',
    nombre: 'Impresión a Color',
    descripcion: 'Hoja tamaño carta, colores vibrantes',
    precio: 5,
    categoria: 'impresiones',
    imagenes: ['🖨️', '🎨', '🌈'],
    imagenUrl: '🖨️',
    stock: 500,
    destacado: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '6',
    nombre: 'Tazas Personalizadas',
    descripcion: 'Diferentes modelos de tazas personalizadas',
    precio: 120,
    categoria: 'regalos',
    imagenes: ['☕', '🎁', '💝'],
    imagenUrl: '☕',
    stock: 10,
    destacado: false,
    variantes: [
      {
        id: 'blanca',
        name: 'Taza Blanca Clásica',
        descripcion: 'Taza cerámica blanca 11oz con foto',
        imagenes: ['☕', '🎁', '💝'],
        precio: 120,
        stock: 5
      },
      {
        id: 'negra',
        name: 'Taza Negra Mate',
        descripcion: 'Taza cerámica negra mate 11oz',
        imagenes: ['🖤', '☕', '🎁'],
        precio: 130,
        stock: 3
      },
      {
        id: 'magica',
        name: 'Taza Mágica',
        descripcion: 'Taza que cambia de color con calor',
        imagenes: ['✨', '☕', '🎁'],
        precio: 150,
        stock: 2
      },
    ],
    createdAt: new Date(),
    updatedAt: new Date(),
  },
];

const categorias = [
  { value: 'todas', label: 'Todas' },
  { value: 'libretas', label: 'Libretas' },
  { value: 'utiles', label: 'Útiles' },
  { value: 'impresiones', label: 'Impresiones' },
  { value: 'regalos', label: 'Regalos' },
];

export default function ProductosPage() {
  const searchParams = useSearchParams();
  const [products] = useState<Product[]>(mockProducts);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [selectedCategory, setSelectedCategory] = useState('todas');
  const [showCart, setShowCart] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Leer categoría desde URL al montar el componente
  useEffect(() => {
    const categoryFromUrl = searchParams.get('categoria');
    if (categoryFromUrl) {
      setSelectedCategory(categoryFromUrl);
    }
  }, [searchParams]);

  // Cargar carrito desde localStorage al montar el componente
  useEffect(() => {
    const savedCart = localStorage.getItem('shoppingCart');
    if (savedCart) {
      try {
        const parsedCart = JSON.parse(savedCart);
        setCart(parsedCart);
      } catch (error) {
        console.error('Error al cargar el carrito:', error);
      }
    }
  }, []);

  // Guardar carrito en localStorage cada vez que cambie
  useEffect(() => {
    localStorage.setItem('shoppingCart', JSON.stringify(cart));
  }, [cart]);

  const filteredProducts = selectedCategory === 'todas'
    ? products
    : products.filter(p => p.categoria === selectedCategory);

  const addToCart = (product: Product, quantity: number = 1, variant?: ProductVariant) => {
    // Create a unique key for cart items (product + variant combination)
    const cartKey = variant ? `${product.id}-${variant.id}` : product.id;
    const existingItem = cart.find(item => {
      const itemKey = item.producto.id;
      return itemKey === cartKey;
    });

    if (existingItem) {
      setCart(cart.map(item =>
        (item.producto.id === cartKey)
          ? { ...item, cantidad: item.cantidad + quantity }
          : item
      ));
    } else {
      // If variant is selected, create a modified product with variant info
      const productToAdd = variant ? {
        ...product,
        id: cartKey,
        nombre: `${product.nombre} - ${variant.name}`,
        precio: variant.precio || product.precio,
        stock: variant.stock,
        imagenUrl: variant.imagenes[0], // Use first image from variant
        imagenes: variant.imagenes,
      } : product;

      setCart([...cart, { producto: productToAdd, cantidad: quantity }]);
    }
  };

  const updateQuantity = (productId: string, change: number) => {
    setCart(cart.map(item =>
      item.producto.id === productId
        ? { ...item, cantidad: Math.max(0, item.cantidad + change) }
        : item
    ).filter(item => item.cantidad > 0));
  };

  const totalCart = cart.reduce((sum, item) => sum + (item.producto.precio * item.cantidad), 0);
  const totalItems = cart.reduce((sum, item) => sum + item.cantidad, 0);

  const handleWhatsAppOrder = () => {
    const message = `¡Hola! Quiero hacer un pedido:\n\n${cart.map(item =>
      `• ${item.producto.nombre} x${item.cantidad} - ${formatPrice(item.producto.precio * item.cantidad)}`
    ).join('\n')}\n\n*Total: ${formatPrice(totalCart)}*`;

    const whatsappUrl = `https://wa.me/5215512345678?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="sticky top-0 z-40 bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700"
      >
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2 text-gray-600 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400"
              >
                <ArrowLeft className="w-5 h-5" />
                <span className="hidden sm:inline">Volver</span>
              </motion.button>
            </Link>

            <h1 className="text-xl font-bold text-gray-900 dark:text-white">Productos</h1>

            <div className="flex items-center gap-3">
              <ThemeToggle />

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowCart(!showCart)}
                className="relative p-3 bg-primary-600 dark:bg-primary-500 text-white rounded-full"
              >
                <ShoppingCart className="w-5 h-5" />
                {totalItems > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center"
                  >
                    {totalItems}
                  </motion.span>
                )}
              </motion.button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Filtros */}
      <div className="sticky top-[73px] z-30 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center gap-2 overflow-x-auto pb-2">
            <Filter className="w-5 h-5 text-gray-500 dark:text-gray-400 flex-shrink-0" />
            {categorias.map(cat => (
              <motion.button
                key={cat.value}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedCategory(cat.value)}
                className={`px-4 py-2 rounded-full font-medium whitespace-nowrap transition-all ${selectedCategory === cat.value
                  ? 'bg-primary-600 dark:bg-primary-500 text-white'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-600'
                  }`}
              >
                {cat.label}
              </motion.button>
            ))}
          </div>
        </div>
      </div>

      {/* Grid de Productos */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredProducts.map((product, index) => (
            <motion.div
              key={product.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ y: -5 }}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden border border-gray-100 dark:border-gray-700 cursor-pointer"
              onClick={() => setSelectedProduct(product)}
            >
              {/* Imagen */}
              <div className="relative h-48 bg-gradient-to-br from-primary-100 to-purple-100 dark:from-primary-900/30 dark:to-purple-900/30 flex items-center justify-center">
                <span className="text-7xl">
                  {product.imagenUrl}
                </span>
                {product.destacado && (
                  <motion.span
                    animate={{ rotate: [0, 5, -5, 0] }}
                    transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 2 }}
                    className="absolute top-3 right-3 text-2xl"
                  >
                    ⭐
                  </motion.span>
                )}
                {product.variantes && product.variantes.length > 0 && (
                  <div className="absolute bottom-3 left-3 bg-white/90 dark:bg-gray-800/90 px-2 py-1 rounded-full text-xs font-medium text-gray-700 dark:text-gray-300">
                    {product.variantes.length} variantes
                  </div>
                )}
              </div>

              {/* Info */}
              <div className="p-5">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                  {product.nombre}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
                  {product.descripcion}
                </p>

                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-2xl font-bold text-primary-600 dark:text-primary-400">
                      {formatPrice(product.precio)}
                    </span>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                      Stock: {product.stock}
                    </p>
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={(e) => {
                      e.stopPropagation();
                      addToCart(product);
                    }}
                    className="bg-primary-600 dark:bg-primary-500 text-white px-4 py-2 rounded-lg hover:bg-primary-700 dark:hover:bg-primary-600 transition-colors flex items-center gap-2"
                  >
                    <ShoppingCart className="w-4 h-4" />
                    Agregar
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Carrito Lateral */}
      {showCart && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowCart(false)}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
          />

          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25 }}
            className="fixed right-0 top-0 h-full w-full sm:w-96 bg-white dark:bg-gray-800 shadow-2xl z-50 flex flex-col"
          >
            {/* Header Carrito */}
            <div className="p-4 border-b border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">Mi Carrito</h3>
                <button
                  onClick={() => setShowCart(false)}
                  className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors"
                >
                  <ArrowLeft className="w-5 h-5 text-gray-700 dark:text-gray-300" />
                </button>
              </div>
            </div>

            {/* Items del Carrito */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {cart.length === 0 ? (
                <div className="text-center py-12">
                  <ShoppingCart className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
                  <p className="text-gray-500 dark:text-gray-400">Tu carrito está vacío</p>
                </div>
              ) : (
                cart.map(item => (
                  <motion.div
                    key={item.producto.id}
                    layout
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="flex gap-4 p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg"
                  >
                    <div className="w-16 h-16 bg-gradient-to-br from-primary-100 to-purple-100 dark:from-primary-900/30 dark:to-purple-900/30 rounded-lg flex items-center justify-center flex-shrink-0">
                      <span className="text-2xl">
                        {item.producto.categoria === 'libretas' && '📓'}
                        {item.producto.categoria === 'utiles' && '✏️'}
                        {item.producto.categoria === 'impresiones' && '🖨️'}
                        {item.producto.categoria === 'regalos' && '🎁'}
                      </span>
                    </div>

                    <div className="flex-1">
                      <h4 className="font-semibold text-sm mb-1 text-gray-900 dark:text-white">
                        {item.producto.nombre}
                      </h4>
                      <p className="text-primary-600 dark:text-primary-400 font-bold">
                        {formatPrice(item.producto.precio * item.cantidad)}
                      </p>

                      <div className="flex items-center gap-2 mt-2">
                        <button
                          onClick={() => updateQuantity(item.producto.id, -1)}
                          className="p-1 bg-white dark:bg-gray-600 rounded hover:bg-gray-200 dark:hover:bg-gray-500 transition-colors"
                        >
                          <Minus className="w-4 h-4 text-gray-700 dark:text-gray-200" />
                        </button>
                        <span className="font-semibold w-8 text-center text-gray-900 dark:text-white">
                          {item.cantidad}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.producto.id, 1)}
                          className="p-1 bg-white dark:bg-gray-600 rounded hover:bg-gray-200 dark:hover:bg-gray-500 transition-colors"
                        >
                          <Plus className="w-4 h-4 text-gray-700 dark:text-gray-200" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))
              )}
            </div>

            {/* Footer Carrito */}
            {cart.length > 0 && (
              <div className="border-t border-gray-200 dark:border-gray-700 p-4 space-y-4">
                <div className="flex items-center justify-between text-xl font-bold">
                  <span className="text-gray-900 dark:text-white">Total:</span>
                  <span className="text-primary-600 dark:text-primary-400">{formatPrice(totalCart)}</span>
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleWhatsAppOrder}
                  className="w-full bg-primary-600 dark:bg-primary-500 text-white px-6 py-4 rounded-lg hover:bg-primary-700 dark:hover:bg-primary-600 transition-colors text-lg font-medium"
                >
                  Pedir por WhatsApp 💬
                </motion.button>

                <p className="text-xs text-center text-gray-500 dark:text-gray-400">
                  Solo efectivo • Entregas en la comunidad
                </p>
              </div>
            )}
          </motion.div>
        </>
      )}

      {/* Product Detail Modal */}
      {selectedProduct && (
        <ProductDetailModal
          product={selectedProduct}
          isOpen={!!selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={addToCart}
        />
      )}
    </div>
  );
}
