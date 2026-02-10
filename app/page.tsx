// app/page.tsx
'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ShoppingBag, Printer, Gift, BookOpen, Sparkles } from 'lucide-react';
import { ThemeToggle } from '@/components/theme-toggle';

const categories = [
  {
    icon: BookOpen,
    title: 'Libretas y Cuadernos',
    description: 'Cuadriculadas, rayadas y más',
    color: 'from-blue-500 to-cyan-500',
    href: '/productos?categoria=libretas'
  },
  {
    icon: ShoppingBag,
    title: 'Útiles Escolares',
    description: 'Colores, pegamento, tijeras',
    color: 'from-purple-500 to-pink-500',
    href: '/productos?categoria=utiles'
  },
  {
    icon: Printer,
    title: 'Impresiones',
    description: 'A color o blanco y negro',
    color: 'from-orange-500 to-red-500',
    href: '/productos?categoria=impresiones'
  },
  {
    icon: Gift,
    title: 'Artículos de Regalo',
    description: 'Detalles especiales',
    color: 'from-green-500 to-emerald-500',
    href: '/productos?categoria=regalos'
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
};

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="sticky top-0 z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-lg border-b border-gray-200 dark:border-gray-700"
      >
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <motion.div
            className="flex items-center gap-2"
            whileHover={{ scale: 1.05 }}
          >
            <Sparkles className="w-8 h-8 text-primary-600 dark:text-primary-400" />
            <h1 className="text-2xl font-bold bg-gradient-to-r from-primary-600 to-purple-600 dark:from-primary-400 dark:to-purple-400 bg-clip-text text-transparent">
              Papelería Miguelon
            </h1>
          </motion.div>

          <div className="flex items-center gap-3">
            <ThemeToggle />
            <Link href="/admin">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="text-sm text-gray-600 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
              >
                Admin
              </motion.button>
            </Link>
          </div>
        </div>
      </motion.header>

      {/* Hero Section */}
      <section className="px-4 py-12 md:py-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto text-center"
        >
          <motion.div
            animate={{
              rotate: [0, 5, -5, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              repeatDelay: 3
            }}
            className="inline-block mb-6"
          >
            <span className="text-6xl md:text-8xl">📚</span>
          </motion.div>

          <h2 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 dark:from-blue-400 dark:via-purple-400 dark:to-pink-400 bg-clip-text text-transparent">
            Tu Papelería de Confianza
          </h2>

          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
            Todo lo que necesitas para la escuela, oficina y más.
            Servicio rápido y precios justos en la comunidad.
          </p>

          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Link
              href="/productos"
              className="inline-block bg-primary-600 dark:bg-primary-500 text-white px-8 py-3 rounded-lg hover:bg-primary-700 dark:hover:bg-primary-600 transition-colors text-lg font-medium"
            >
              Ver Productos
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* Categories Grid */}
      <section className="px-4 py-12 max-w-7xl mx-auto">
        <motion.h3
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-3xl font-bold text-center mb-12 text-gray-900 dark:text-white"
        >
          Nuestras Categorías
        </motion.h3>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {categories.map((category, index) => (
            <motion.div
              key={index}
              variants={item}
              whileHover={{ scale: 1.03, rotate: 1 }}
              whileTap={{ scale: 0.98 }}
            >
              <Link href={category.href}>
                <div className={`card p-8 bg-gradient-to-br ${category.color} text-white overflow-hidden relative group cursor-pointer`}>
                  <motion.div
                    className="absolute inset-0 bg-white/20"
                    initial={{ x: '-100%' }}
                    whileHover={{ x: '100%' }}
                    transition={{ duration: 0.6 }}
                  />

                  <category.icon className="w-12 h-12 mb-4 relative z-10" />
                  <h4 className="text-2xl font-bold mb-2 relative z-10">
                    {category.title}
                  </h4>
                  <p className="text-white/90 relative z-10">
                    {category.description}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Features */}
      <section className="px-4 py-12 bg-gradient-to-r from-primary-600 to-purple-600 text-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center"
          >
            <div>
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="text-5xl mb-4"
              >
                ⚡
              </motion.div>
              <h4 className="text-xl font-bold mb-2">Servicio Rápido</h4>
              <p className="text-white/90">Atención inmediata</p>
            </div>

            <div>
              <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                className="text-5xl mb-4"
              >
                💰
              </motion.div>
              <h4 className="text-xl font-bold mb-2">Precios Justos</h4>
              <p className="text-white/90">Solo efectivo</p>
            </div>

            <div>
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="text-5xl mb-4"
              >
                ❤️
              </motion.div>
              <h4 className="text-xl font-bold mb-2">Atención Cercana</h4>
              <p className="text-white/90">Como en familia</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-gray-400">
            © 2024 Papelería Miguelon - Hecho con ❤️ para la comunidad
          </p>
        </div>
      </footer>
    </main>
  );
}
