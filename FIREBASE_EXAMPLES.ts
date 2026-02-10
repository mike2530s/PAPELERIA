// EJEMPLO: Cómo usar las funciones de Firebase en tu app

// ==================== EN EL PANEL DE ADMIN ====================

// Importar las funciones
import {
  getAllProducts,
  createProduct,
  updateProduct,
  deleteProduct,
  uploadProductImage
} from '@/lib/api/products';

// Ejemplo 1: Cargar productos al iniciar
useEffect(() => {
  async function loadProducts() {
    try {
      const productos = await getAllProducts();
      setProducts(productos);
    } catch (error) {
      console.error('Error:', error);
    }
  }
  loadProducts();
}, []);

// Ejemplo 2: Crear nuevo producto con imagen
async function handleCreateProduct(formData: FormData, imageFile: File) {
  try {
    const productId = await createProduct(
      {
        nombre: formData.get('nombre') as string,
        descripcion: formData.get('descripcion') as string,
        precio: parseFloat(formData.get('precio') as string),
        categoria: formData.get('categoria') as Product['categoria'],
        stock: parseInt(formData.get('stock') as string),
        destacado: formData.get('destacado') === 'true',
      },
      imageFile
    );
    
    console.log('Producto creado con ID:', productId);
    // Recargar lista de productos
    const productos = await getAllProducts();
    setProducts(productos);
  } catch (error) {
    console.error('Error al crear producto:', error);
    alert('No se pudo crear el producto');
  }
}

// Ejemplo 3: Actualizar producto existente
async function handleUpdateProduct(productId: string, updates: any, newImage?: File) {
  try {
    await updateProduct(productId, updates, newImage);
    
    console.log('Producto actualizado');
    // Recargar lista
    const productos = await getAllProducts();
    setProducts(productos);
  } catch (error) {
    console.error('Error al actualizar:', error);
    alert('No se pudo actualizar el producto');
  }
}

// Ejemplo 4: Eliminar producto
async function handleDeleteProduct(productId: string, imageUrl: string) {
  if (!confirm('¿Estás seguro de eliminar este producto?')) return;
  
  try {
    await deleteProduct(productId, imageUrl);
    
    console.log('Producto eliminado');
    // Recargar lista
    const productos = await getAllProducts();
    setProducts(productos);
  } catch (error) {
    console.error('Error al eliminar:', error);
    alert('No se pudo eliminar el producto');
  }
}

// ==================== EN LA TIENDA ====================

import { getAllProducts, getProductsByCategory, getFeaturedProducts } from '@/lib/api/products';

// Ejemplo 5: Cargar productos en la tienda
useEffect(() => {
  async function loadStoreProducts() {
    try {
      if (selectedCategory === 'todas') {
        const productos = await getAllProducts();
        setProducts(productos);
      } else {
        const productos = await getProductsByCategory(selectedCategory);
        setProducts(productos);
      }
    } catch (error) {
      console.error('Error:', error);
    }
  }
  loadStoreProducts();
}, [selectedCategory]);

// Ejemplo 6: Cargar productos destacados
useEffect(() => {
  async function loadFeatured() {
    try {
      const destacados = await getFeaturedProducts();
      setFeaturedProducts(destacados);
    } catch (error) {
      console.error('Error:', error);
    }
  }
  loadFeatured();
}, []);

// ==================== AUTENTICACIÓN (OPCIONAL) ====================

import { signInWithEmailAndPassword, signOut } from 'firebase/auth';
import { auth } from '@/lib/firebase';

// Ejemplo 7: Login de admin
async function handleAdminLogin(email: string, password: string) {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    console.log('Admin logueado:', userCredential.user.uid);
    // Redirigir al panel admin
    router.push('/admin');
  } catch (error) {
    console.error('Error de login:', error);
    alert('Credenciales incorrectas');
  }
}

// Ejemplo 8: Logout
async function handleLogout() {
  try {
    await signOut(auth);
    router.push('/');
  } catch (error) {
    console.error('Error al cerrar sesión:', error);
  }
}

// Ejemplo 9: Proteger ruta de admin
useEffect(() => {
  const unsubscribe = auth.onAuthStateChanged((user) => {
    if (!user) {
      // No hay usuario logueado, redirigir a login
      router.push('/login');
    }
  });
  
  return () => unsubscribe();
}, []);

// ==================== MANEJO DE STOCK ====================

import { updateStock } from '@/lib/api/products';

// Ejemplo 10: Decrementar stock después de venta
async function handleSale(productId: string, quantitySold: number) {
  try {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const newStock = product.stock - quantitySold;
    await updateStock(productId, newStock);
    
    console.log('Stock actualizado');
  } catch (error) {
    console.error('Error al actualizar stock:', error);
  }
}

// ==================== BÚSQUEDA ====================

import { searchProducts } from '@/lib/api/products';

// Ejemplo 11: Buscar productos
async function handleSearch(searchTerm: string) {
  try {
    if (searchTerm.trim() === '') {
      const productos = await getAllProducts();
      setProducts(productos);
    } else {
      const resultados = await searchProducts(searchTerm);
      setProducts(resultados);
    }
  } catch (error) {
    console.error('Error en búsqueda:', error);
  }
}

// ==================== TIPS Y MEJORES PRÁCTICAS ====================

/*
1. LOADING STATES
   Siempre muestra un indicador de carga mientras se hacen peticiones:
*/
const [isLoading, setIsLoading] = useState(false);

async function loadData() {
  setIsLoading(true);
  try {
    const data = await getAllProducts();
    setProducts(data);
  } catch (error) {
    console.error(error);
  } finally {
    setIsLoading(false);
  }
}

/*
2. ERROR HANDLING
   Maneja errores de forma user-friendly:
*/
const [error, setError] = useState<string | null>(null);

async function loadData() {
  try {
    setError(null);
    const data = await getAllProducts();
    setProducts(data);
  } catch (error) {
    setError('No se pudieron cargar los productos. Intenta de nuevo.');
  }
}

/*
3. OPTIMISTIC UI
   Actualiza la UI antes de que la operación termine:
*/
async function handleDelete(productId: string) {
  // Optimistic update
  setProducts(products.filter(p => p.id !== productId));
  
  try {
    await deleteProduct(productId);
  } catch (error) {
    // Revertir si falla
    const productos = await getAllProducts();
    setProducts(productos);
    alert('Error al eliminar');
  }
}

/*
4. DEBOUNCING EN BÚSQUEDAS
   Evita hacer muchas peticiones mientras el usuario escribe:
*/
const [searchTerm, setSearchTerm] = useState('');

useEffect(() => {
  const timer = setTimeout(() => {
    if (searchTerm) {
      handleSearch(searchTerm);
    }
  }, 500); // Espera 500ms después de que el usuario deje de escribir
  
  return () => clearTimeout(timer);
}, [searchTerm]);

/*
5. CACHÉ LOCAL
   Guarda datos en localStorage para cargas más rápidas:
*/
async function loadProducts() {
  // Cargar del caché primero
  const cached = localStorage.getItem('products');
  if (cached) {
    setProducts(JSON.parse(cached));
  }
  
  // Luego actualizar desde Firebase
  const productos = await getAllProducts();
  setProducts(productos);
  localStorage.setItem('products', JSON.stringify(productos));
}

export {};
