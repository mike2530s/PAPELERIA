// lib/types.ts
export interface ProductVariant {
  id: string;
  name: string; // Brand/Model name (e.g., "Scribe 100 hojas")
  descripcion: string; // Description of this variant
  imagenes: string[]; // Multiple images for carousel
  precio: number;
  stock: number;
}

export interface Product {
  id: string;
  nombre: string;
  descripcion: string;
  precio: number;
  categoria: 'libretas' | 'utiles' | 'impresiones' | 'regalos';
  imagenes: string[]; // Multiple images for carousel
  imagenUrl: string; // Main image (for backward compatibility)
  imageStoragePath?: string; // Firebase Storage path for deletion
  stock: number;
  destacado: boolean;
  variantes?: ProductVariant[]; // Optional variants
  createdAt: Date;
  updatedAt: Date;
}

export interface CartItem {
  producto: Product;
  cantidad: number;
}

export interface Order {
  id: string;
  productos: CartItem[];
  total: number;
  nombreCliente: string;
  telefono: string;
  estado: 'pendiente' | 'completado' | 'cancelado';
  createdAt: Date;
}
