import {
    collection,
    doc,
    getDocs,
    getDoc,
    addDoc,
    updateDoc,
    deleteDoc,
    query,
    orderBy,
    Timestamp,
} from 'firebase/firestore';
import { db } from './firebase';
import { Product } from './types';

const PRODUCTS_COLLECTION = 'products';

/**
 * Get all products from Firestore
 */
export async function getProducts(): Promise<Product[]> {
    try {
        const productsRef = collection(db, PRODUCTS_COLLECTION);
        const q = query(productsRef, orderBy('createdAt', 'desc'));
        const querySnapshot = await getDocs(q);

        return querySnapshot.docs.map((doc) => ({
            id: doc.id,
            ...doc.data(),
            createdAt: doc.data().createdAt?.toDate() || new Date(),
            updatedAt: doc.data().updatedAt?.toDate() || new Date(),
        })) as Product[];
    } catch (error) {
        console.error('Error getting products:', error);
        throw new Error('Failed to fetch products');
    }
}

/**
 * Get a single product by ID
 */
export async function getProduct(id: string): Promise<Product | null> {
    try {
        const docRef = doc(db, PRODUCTS_COLLECTION, id);
        const docSnap = await getDoc(docRef);

        if (!docSnap.exists()) {
            return null;
        }

        return {
            id: docSnap.id,
            ...docSnap.data(),
            createdAt: docSnap.data().createdAt?.toDate() || new Date(),
            updatedAt: docSnap.data().updatedAt?.toDate() || new Date(),
        } as Product;
    } catch (error) {
        console.error('Error getting product:', error);
        throw new Error('Failed to fetch product');
    }
}

/**
 * Create a new product
 */
export async function createProduct(
    productData: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>
): Promise<string> {
    try {
        const productsRef = collection(db, PRODUCTS_COLLECTION);
        const now = Timestamp.now();

        const docRef = await addDoc(productsRef, {
            ...productData,
            createdAt: now,
            updatedAt: now,
        });

        return docRef.id;
    } catch (error) {
        console.error('Error creating product:', error);
        throw new Error('Failed to create product');
    }
}

/**
 * Update an existing product
 */
export async function updateProduct(
    id: string,
    productData: Partial<Omit<Product, 'id' | 'createdAt' | 'updatedAt'>>
): Promise<void> {
    try {
        const docRef = doc(db, PRODUCTS_COLLECTION, id);
        await updateDoc(docRef, {
            ...productData,
            updatedAt: Timestamp.now(),
        });
    } catch (error) {
        console.error('Error updating product:', error);
        throw new Error('Failed to update product');
    }
}

/**
 * Delete a product
 */
export async function deleteProduct(id: string): Promise<void> {
    try {
        const docRef = doc(db, PRODUCTS_COLLECTION, id);
        await deleteDoc(docRef);
    } catch (error) {
        console.error('Error deleting product:', error);
        throw new Error('Failed to delete product');
    }
}
