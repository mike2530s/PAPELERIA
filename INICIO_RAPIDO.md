# 🚀 INICIO RÁPIDO - Papelería Miguelon

## ⚡ Setup en 5 minutos

### 1️⃣ Instalar Node.js
Si no lo tienes: https://nodejs.org/ (descargar LTS)

### 2️⃣ Abrir terminal en la carpeta del proyecto

```bash
cd papeleria-webapp
```

### 3️⃣ Instalar dependencias

```bash
npm install
```

### 4️⃣ Iniciar en modo desarrollo

```bash
npm run dev
```

### 5️⃣ Abrir en el navegador

```
http://localhost:3000
```

---

## 🔥 Conectar Firebase (Opcional pero recomendado)

### Paso 1: Crear proyecto Firebase

1. Ve a: https://console.firebase.google.com/
2. Click en "Agregar proyecto"
3. Nombra tu proyecto: "papeleria-don-vino"
4. Desactiva Google Analytics (opcional)
5. Click "Crear proyecto"

### Paso 2: Registrar app web

1. En la consola de Firebase, click en "Web" (</>)
2. Nombra tu app: "Papelería Web"
3. Click "Registrar app"
4. **COPIA las credenciales que aparecen**

### Paso 3: Pegar credenciales

Abre el archivo: `lib/firebase.ts`

Reemplaza esto:
```typescript
const firebaseConfig = {
  apiKey: "TU_API_KEY_AQUI",
  authDomain: "tu-proyecto.firebaseapp.com",
  // ...
};
```

Con tus credenciales reales.

### Paso 4: Habilitar servicios

En Firebase Console:

**Firestore Database:**
1. Click en "Firestore Database" en el menú
2. Click "Crear base de datos"
3. Selecciona "Modo de prueba"
4. Ubicación: tu región más cercana
5. Click "Habilitar"

**Storage:**
1. Click en "Storage" en el menú
2. Click "Comenzar"
3. Modo de prueba
4. Click "Listo"

**Authentication (Opcional):**
1. Click en "Authentication"
2. Click "Comenzar"
3. Habilita "Correo electrónico/contraseña"
4. Guarda

### Paso 5: Usar funciones de Firebase

Descomenta el código en `app/admin/page.tsx`:

```typescript
// Reemplaza los datos mock por esto:
import { getAllProducts } from '@/lib/api/products';

useEffect(() => {
  async function loadProducts() {
    const productos = await getAllProducts();
    setProducts(productos);
  }
  loadProducts();
}, []);
```

---

## 📱 Ver en tu celular

### Opción 1: En la misma red WiFi

1. Encuentra tu IP local:
   - Windows: `ipconfig` en cmd
   - Mac/Linux: `ifconfig` en terminal
   
2. En tu celular, abre:
   ```
   http://TU_IP:3000
   ```
   Ejemplo: `http://192.168.1.100:3000`

### Opción 2: Deploy rápido (Gratis)

```bash
# Instalar Vercel CLI
npm i -g vercel

# Deploy
vercel
```

Sigue las instrucciones → obtendrás un link público

---

## 🎨 Personalizar

### Cambiar colores
Edita: `tailwind.config.js`

### Cambiar nombre
Edita: `app/page.tsx` y `app/layout.tsx`

### Cambiar WhatsApp
Edita: `app/productos/page.tsx`
Busca: `wa.me/5215512345678`
Cambia por tu número

---

## 📁 Estructura Simple

```
papeleria-webapp/
├── app/
│   ├── page.tsx           ← Página principal 🏠
│   ├── productos/
│   │   └── page.tsx       ← Catálogo 📚
│   └── admin/
│       └── page.tsx       ← Panel admin 👨‍💼
├── lib/
│   ├── firebase.ts        ← Config Firebase 🔥
│   └── api/
│       └── products.ts    ← Funciones CRUD
└── README.md              ← Documentación completa
```

---

## 🐛 Problemas Comunes

### "npm not found"
→ Instala Node.js primero

### "Port 3000 already in use"
→ Usa otro puerto: `npm run dev -- -p 3001`

### "Firebase not configured"
→ Revisa `lib/firebase.ts` - pega tus credenciales

### La app no carga en el celular
→ Asegúrate de estar en la misma WiFi

---

## ✅ Checklist Antes de Lanzar

- [ ] Configuraste Firebase
- [ ] Cambiaste el número de WhatsApp
- [ ] Probaste en tu celular
- [ ] Subiste al menos 5 productos de prueba
- [ ] Probaste el carrito de compras
- [ ] Probaste agregar/editar/eliminar productos

---

## 🚀 Siguiente Nivel

1. Agrega autenticación al admin
2. Implementa analytics
3. Optimiza imágenes (WebP)
4. Agrega búsqueda de productos
5. Crea cupones de descuento

---

## 📞 Ayuda

- 📖 README completo: `README.md`
- 🔥 Ejemplos Firebase: `FIREBASE_EXAMPLES.ts`
- 🌐 Next.js Docs: https://nextjs.org/docs
- 🔥 Firebase Docs: https://firebase.google.com/docs

---

**¡Listo! Tu papelería está lista para vender 🎉**
