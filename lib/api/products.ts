// lib/api/products.ts
// Funciones para interactuar con Firebase Firestore

import { 
  collection, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  doc, 
  getDocs,
  query,
  where,
  orderBy,
  Timestamp 
} from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL, deleteObject } from 'firebase/storage';
import { db, storage } from '@/lib/firebase';
import { Product } from '@/lib/types';

// ==================== CREATE ====================

/**
 * Crear un nuevo producto
 */
export async function createProduct(
  productData: Omit<Product, 'id' | 'createdAt' | 'updatedAt' | 'imagenUrl'>,
  imageFile?: File
): Promise<string> {
  try {
    let imagenUrl = '/placeholder.jpg';

    // 1. Subir imagen si existe
    if (imageFile) {
      imagenUrl = await uploadProductImage(imageFile);
    }

    // 2. Crear documento en Firestore
    const docRef = await addDoc(collection(db, 'productos'), {
      ...productData,
      imagenUrl,
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now(),
    });

    return docRef.id;
  } catch (error) {
    console.error('Error al crear producto:', error);
    throw new Error('No se pudo crear el producto');
  }
}

/**
 * Subir imagen a Firebase Storage
 */
export async function uploadProductImage(file: File): Promise<string> {
  try {
    // Generar nombre único para la imagen
    const fileName = `${Date.now()}_${file.name}`;
    const storageRef = ref(storage, `productos/${fileName}`);

    // Subir archivo
    await uploadBytes(storageRef, file);

    // Obtener URL pública
    const downloadURL = await getDownloadURL(storageRef);
    return downloadURL;
  } catch (error) {
    console.error('Error al subir imagen:', error);
    throw new Error('No se pudo subir la imagen');
  }
}

// ==================== READ ====================

/**
 * Obtener todos los productos
 */
export async function getAllProducts(): Promise<Product[]> {
  try {
    const q = query(collection(db, 'productos'), orderBy('createdAt', 'desc'));
    const querySnapshot = await getDocs(q);

    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      createdAt: doc.data().createdAt?.toDate() || new Date(),
      updatedAt: doc.data().updatedAt?.toDate() || new Date(),
    })) as Product[];
  } catch (error) {
    console.error('Error al obtener productos:', error);
    throw new Error('No se pudieron obtener los productos');
  }
}

/**
 * Obtener productos por categoría
 */
export async function getProductsByCategory(categoria: string): Promise<Product[]> {
  try {
    const q = query(
      collection(db, 'productos'),
      where('categoria', '==', categoria),
      orderBy('createdAt', 'desc')
    );
    const querySnapshot = await getDocs(q);

    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      createdAt: doc.data().createdAt?.toDate() || new Date(),
      updatedAt: doc.data().updatedAt?.toDate() || new Date(),
    })) as Product[];
  } catch (error) {
    console.error('Error al obtener productos por categoría:', error);
    throw new Error('No se pudieron obtener los productos');
  }
}

/**
 * Obtener productos destacados
 */
export async function getFeaturedProducts(): Promise<Product[]> {
  try {
    const q = query(
      collection(db, 'productos'),
      where('destacado', '==', true),
      orderBy('createdAt', 'desc')
    );
    const querySnapshot = await getDocs(q);

    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      createdAt: doc.data().createdAt?.toDate() || new Date(),
      updatedAt: doc.data().updatedAt?.toDate() || new Date(),
    })) as Product[];
  } catch (error) {
    console.error('Error al obtener productos destacados:', error);
    throw new Error('No se pudieron obtener los productos destacados');
  }
}

// ==================== UPDATE ====================

/**
 * Actualizar un producto
 */
export async function updateProduct(
  productId: string,
  updates: Partial<Omit<Product, 'id' | 'createdAt' | 'updatedAt'>>,
  newImageFile?: File
): Promise<void> {
  try {
    const productRef = doc(db, 'productos', productId);

    // Si hay nueva imagen, subirla primero
    if (newImageFile) {
      updates.imagenUrl = await uploadProductImage(newImageFile);
    }

    // Actualizar documento
    await updateDoc(productRef, {
      ...updates,
      updatedAt: Timestamp.now(),
    });
  } catch (error) {
    console.error('Error al actualizar producto:', error);
    throw new Error('No se pudo actualizar el producto');
  }
}

/**
 * Actualizar stock de un producto
 */
export async function updateStock(productId: string, newStock: number): Promise<void> {
  try {
    const productRef = doc(db, 'productos', productId);
    await updateDoc(productRef, {
      stock: newStock,
      updatedAt: Timestamp.now(),
    });
  } catch (error) {
    console.error('Error al actualizar stock:', error);
    throw new Error('No se pudo actualizar el stock');
  }
}

// ==================== DELETE ====================

/**
 * Eliminar un producto
 */
export async function deleteProduct(productId: string, imageUrl?: string): Promise<void> {
  try {
    // 1. Eliminar imagen de Storage si existe
    if (imageUrl && !imageUrl.includes('placeholder')) {
      try {
        const imageRef = ref(storage, imageUrl);
        await deleteObject(imageRef);
      } catch (error) {
        console.warn('No se pudo eliminar la imagen:', error);
      }
    }

    // 2. Eliminar documento de Firestore
    const productRef = doc(db, 'productos', productId);
    await deleteDoc(productRef);
  } catch (error) {
    console.error('Error al eliminar producto:', error);
    throw new Error('No se pudo eliminar el producto');
  }
}

// ==================== UTILS ====================

/**
 * Verificar si un producto existe
 */
export async function productExists(productId: string): Promise<boolean> {
  try {
    const productRef = doc(db, 'productos', productId);
    const productSnap = await getDocs(query(collection(db, 'productos'), where('__name__', '==', productId)));
    return !productSnap.empty;
  } catch (error) {
    console.error('Error al verificar producto:', error);
    return false;
  }
}

/**
 * Buscar productos por nombre
 */
export async function searchProducts(searchTerm: string): Promise<Product[]> {
  try {
    // Obtener todos los productos y filtrar en el cliente
    // (Firestore no tiene búsqueda full-text nativa)
    const allProducts = await getAllProducts();
    
    const lowerSearchTerm = searchTerm.toLowerCase();
    return allProducts.filter(product =>
      product.nombre.toLowerCase().includes(lowerSearchTerm) ||
      product.descripcion.toLowerCase().includes(lowerSearchTerm)
    );
  } catch (error) {
    console.error('Error al buscar productos:', error);
    throw new Error('No se pudieron buscar los productos');
  }
}
