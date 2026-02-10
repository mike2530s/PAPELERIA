# 📚 Papelería Miguelon - Web App

Una aplicación web moderna y responsive para gestionar una papelería local con panel de administración completo.

## ✨ Características

- 🎨 **Diseño Mobile-First**: Optimizado 100% para dispositivos móviles
- ✨ **Animaciones Smooth**: Transiciones tipo Google Labs con Framer Motion
- 🛒 **Carrito de Compras**: Sistema de pedidos con integración WhatsApp
- 🔐 **Panel de Admin**: CRUD completo para gestionar productos
- 🖼️ **Upload de Imágenes**: Subida y gestión de fotos de productos
- 💰 **Pagos en Efectivo**: Sistema simple para ventas locales
- 🔥 **Firebase Ready**: Preparado para conectar con Firebase

## 🚀 Tecnologías

- **Next.js 14** - Framework React con App Router
- **TypeScript** - Tipado estático
- **Tailwind CSS** - Estilos utility-first
- **Framer Motion** - Animaciones fluidas
- **Firebase** - Base de datos, Auth y Storage (configurar)
- **Lucide Icons** - Íconos modernos

## 📦 Instalación

### 1. Instalar dependencias

```bash
npm install
```

### 2. Configurar Firebase

1. Ve a [Firebase Console](https://console.firebase.google.com/)
2. Crea un nuevo proyecto (o usa uno existente)
3. Ve a **Project Settings** → **General**
4. En "Your apps", selecciona **Web app** (</>)
5. Copia las credenciales
6. Pega las credenciales en `lib/firebase.ts`

```typescript
const firebaseConfig = {
  apiKey: "TU_API_KEY",
  authDomain: "tu-proyecto.firebaseapp.com",
  projectId: "tu-proyecto-id",
  storageBucket: "tu-proyecto.appspot.com",
  messagingSenderId: "123456789",
  appId: "tu-app-id"
};
```

### 3. Habilitar servicios de Firebase

En Firebase Console:

- **Authentication**: Habilita Email/Password
- **Firestore Database**: Crea una base de datos
- **Storage**: Habilita Storage para imágenes

### 4. Ejecutar en desarrollo

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000)

## 📁 Estructura del Proyecto

```
papeleria-webapp/
├── app/
│   ├── page.tsx              # Página principal (tienda)
│   ├── productos/
│   │   └── page.tsx          # Catálogo de productos
│   ├── admin/
│   │   └── page.tsx          # Panel administrador (CRUD)
│   ├── layout.tsx            # Layout principal
│   └── globals.css           # Estilos globales
├── lib/
│   ├── firebase.ts           # Configuración Firebase
│   ├── types.ts              # Tipos TypeScript
│   └── utils.ts              # Utilidades
├── components/               # Componentes reutilizables
└── public/                   # Archivos estáticos
```

## 🎯 Características del CRUD

### Panel de Administración (`/admin`)

- ✅ **Crear** productos nuevos
- ✅ **Editar** productos existentes
- ✅ **Eliminar** productos
- ✅ **Subir imágenes** (drag & drop)
- ✅ **Gestionar stock** y precios
- ✅ **Categorizar** productos
- ✅ **Destacar** productos populares
- ✅ **Vista de estadísticas**

### Tienda (`/productos`)

- ✅ Filtrado por categorías
- ✅ Carrito de compras con animaciones
- ✅ Integración con WhatsApp para pedidos
- ✅ Responsive design
- ✅ Animaciones smooth entre vistas

## 🔥 Conectar con Firebase (Pasos detallados)

### 1. Crear colección de productos en Firestore

```javascript
// Estructura de documento en Firestore
productos (colección)
  └── [documentID]
      ├── nombre: string
      ├── descripcion: string
      ├── precio: number
      ├── categoria: string
      ├── imagenUrl: string
      ├── stock: number
      ├── destacado: boolean
      ├── createdAt: timestamp
      └── updatedAt: timestamp
```

### 2. Reglas de seguridad en Firestore

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Productos: Lectura pública, escritura solo admin
    match /productos/{productId} {
      allow read: if true;
      allow write: if request.auth != null;
    }
  }
}
```

### 3. Reglas de Storage

```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /productos/{productId}/{allImages=**} {
      allow read: if true;
      allow write: if request.auth != null;
    }
  }
}
```

## 📱 Funciones Principales

### Agregar un producto (Admin)

```typescript
import { collection, addDoc } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';

// 1. Subir imagen a Storage
const imageRef = ref(storage, `productos/${file.name}`);
await uploadBytes(imageRef, file);
const imagenUrl = await getDownloadURL(imageRef);

// 2. Guardar producto en Firestore
await addDoc(collection(db, 'productos'), {
  nombre,
  descripcion,
  precio,
  categoria,
  imagenUrl,
  stock,
  destacado,
  createdAt: new Date(),
  updatedAt: new Date()
});
```

### Listar productos (Tienda)

```typescript
import { collection, getDocs } from 'firebase/firestore';

const querySnapshot = await getDocs(collection(db, 'productos'));
const productos = querySnapshot.docs.map(doc => ({
  id: doc.id,
  ...doc.data()
}));
```

## 🎨 Personalización

### Colores del tema

Edita `tailwind.config.js`:

```javascript
theme: {
  extend: {
    colors: {
      primary: {
        500: '#0ea5e9',  // Cambia este color
        600: '#0284c7',
        // ...
      }
    }
  }
}
```

### Animaciones

Las animaciones están en `app/page.tsx` y `app/productos/page.tsx` usando Framer Motion:

```typescript
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.5 }}
>
  {/* Tu contenido */}
</motion.div>
```

## 📲 Integración WhatsApp

Actualiza el número de teléfono en `app/productos/page.tsx`:

```typescript
const whatsappUrl = `https://wa.me/521XXXXXXXXXX?text=${encodeURIComponent(message)}`;
```

## 🚀 Deploy en Vercel (Gratis)

1. Push tu código a GitHub
2. Ve a [vercel.com](https://vercel.com)
3. Importa tu repositorio
4. ¡Listo! Auto-deploy en cada push

### Variables de entorno en Vercel

Agrega las credenciales de Firebase como variables de entorno:

```
NEXT_PUBLIC_FIREBASE_API_KEY=tu_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=tu_auth_domain
NEXT_PUBLIC_FIREBASE_PROJECT_ID=tu_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=tu_storage_bucket
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=tu_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=tu_app_id
```

## 🎯 Próximas Mejoras

- [ ] Sistema de autenticación para admin
- [ ] Dashboard con métricas de ventas
- [ ] Notificaciones push (PWA)
- [ ] Chat en vivo con clientes
- [ ] Sistema de cupones/descuentos
- [ ] Historial de pedidos
- [ ] Búsqueda de productos

## 📝 Notas

- **Mockup Mode**: El código actual usa datos de ejemplo. Para producción, conecta todas las funciones con Firebase.
- **Autenticación**: Actualmente no hay protección en `/admin`. Implementa Firebase Auth para producción.
- **Imágenes**: Las imágenes actualmente son placeholders. Conecta con Firebase Storage para subir reales.

## 💡 Tips

1. **Mobile First**: Prueba siempre en modo responsive del navegador
2. **Animaciones**: No abuses de las animaciones, pueden afectar el performance
3. **Imágenes**: Optimiza las imágenes antes de subirlas (usa WebP)
4. **SEO**: Agrega meta tags relevantes en cada página
5. **Analytics**: Considera agregar Google Analytics

## 🆘 Troubleshooting

**Error: Firebase not configured**
- Verifica que hayas actualizado las credenciales en `lib/firebase.ts`

**Error: Permission denied**
- Revisa las reglas de seguridad en Firestore y Storage

**Animaciones lentas**
- Reduce el número de animaciones simultáneas
- Usa `will-change` CSS para optimizar

## 📞 Soporte

Si tienes dudas:
1. Revisa la [documentación de Next.js](https://nextjs.org/docs)
2. Consulta la [documentación de Firebase](https://firebase.google.com/docs)
3. Busca en [Stack Overflow](https://stackoverflow.com)

---

**¡Hecho con ❤️ para Papelería Miguelon!**
# PAPELERIA
# PAPELERIA
# pape
# pape
#   P A P E L E R I A  
 