import { ref, uploadBytes, getDownloadURL, deleteObject } from 'firebase/storage';
import { storage } from './firebase';
import { compressImage, validateImageFile } from './image-compression';

/**
 * Upload a product image to Firebase Storage with automatic compression
 * 
 * @param file - The image file to upload
 * @param productId - The product ID (used for file naming)
 * @param onProgress - Optional callback for compression progress
 * @returns Object with imageUrl and storagePath
 */
export async function uploadProductImage(
    file: File,
    productId: string,
    onProgress?: (progress: number) => void
): Promise<{ imageUrl: string; storagePath: string }> {
    // Validate file
    const validation = validateImageFile(file);
    if (!validation.valid) {
        throw new Error(validation.error);
    }

    try {
        // Compress image
        const compressedFile = await compressImage(file, {
            onProgress,
        });

        // Create storage reference
        const timestamp = Date.now();
        const fileName = `${productId}_${timestamp}.${compressedFile.type.split('/')[1]}`;
        const storagePath = `products/${fileName}`;
        const storageRef = ref(storage, storagePath);

        // Upload to Firebase Storage
        await uploadBytes(storageRef, compressedFile);

        // Get download URL
        const imageUrl = await getDownloadURL(storageRef);

        return { imageUrl, storagePath };
    } catch (error) {
        console.error('Error uploading image:', error);
        throw new Error('Failed to upload image');
    }
}

/**
 * Delete a product image from Firebase Storage
 * 
 * @param storagePath - The storage path of the image to delete
 */
export async function deleteProductImage(storagePath: string): Promise<void> {
    try {
        const storageRef = ref(storage, storagePath);
        await deleteObject(storageRef);
    } catch (error) {
        console.error('Error deleting image:', error);
        throw new Error('Failed to delete image');
    }
}

/**
 * Get image URL from storage path
 * 
 * @param storagePath - The storage path
 * @returns Download URL
 */
export async function getImageUrl(storagePath: string): Promise<string> {
    try {
        const storageRef = ref(storage, storagePath);
        return await getDownloadURL(storageRef);
    } catch (error) {
        console.error('Error getting image URL:', error);
        throw new Error('Failed to get image URL');
    }
}
