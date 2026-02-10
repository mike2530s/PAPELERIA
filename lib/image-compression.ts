import imageCompression from 'browser-image-compression';

export interface CompressionOptions {
    maxSizeMB?: number;
    maxWidthOrHeight?: number;
    useWebWorker?: boolean;
    onProgress?: (progress: number) => void;
}

/**
 * Compress an image file before uploading
 * Reduces file size from 5+ MB to ~200-500 KB while maintaining quality
 * 
 * @param file - The image file to compress
 * @param options - Compression options
 * @returns Compressed image file
 */
export async function compressImage(
    file: File,
    options: CompressionOptions = {}
): Promise<File> {
    const defaultOptions = {
        maxSizeMB: 0.5, // 500 KB max
        maxWidthOrHeight: 1200, // Max dimension
        useWebWorker: true,
        ...options,
    };

    try {
        console.log(`Original file size: ${(file.size / 1024 / 1024).toFixed(2)} MB`);

        const compressedFile = await imageCompression(file, defaultOptions);

        console.log(`Compressed file size: ${(compressedFile.size / 1024 / 1024).toFixed(2)} MB`);
        console.log(`Compression ratio: ${((1 - compressedFile.size / file.size) * 100).toFixed(1)}%`);

        return compressedFile;
    } catch (error) {
        console.error('Error compressing image:', error);
        throw new Error('Failed to compress image');
    }
}

/**
 * Validate image file type and size
 */
export function validateImageFile(file: File): { valid: boolean; error?: string } {
    const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
    const maxSize = 10 * 1024 * 1024; // 10 MB before compression

    if (!validTypes.includes(file.type)) {
        return {
            valid: false,
            error: 'Tipo de archivo no válido. Solo se permiten JPG, PNG y WebP.',
        };
    }

    if (file.size > maxSize) {
        return {
            valid: false,
            error: 'El archivo es demasiado grande. Máximo 10 MB.',
        };
    }

    return { valid: true };
}
