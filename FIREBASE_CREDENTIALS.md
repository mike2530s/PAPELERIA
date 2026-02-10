# Instrucciones para Agregar tus Credenciales de Firebase

## Paso 1: Obtener las Credenciales

1. Ve a [Firebase Console](https://console.firebase.google.com/)
2. Selecciona tu proyecto
3. Click en el **icono de engranaje ⚙️** (arriba a la izquierda)
4. Selecciona **"Configuración del proyecto"**
5. Baja hasta **"Tus apps"**
6. Verás algo como esto:

```javascript
const firebaseConfig = {
  apiKey: "AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXXX",
  authDomain: "tu-proyecto.firebaseapp.com",
  projectId: "tu-proyecto-id",
  storageBucket: "tu-proyecto.appspot.com",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:abcdef123456"
};
```

## Paso 2: Editar el Archivo `.env.local`

1. Abre el archivo `.env.local` en tu proyecto
2. Reemplaza los valores `your_*` con tus credenciales reales:

```bash
NEXT_PUBLIC_FIREBASE_API_KEY=AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=tu-proyecto.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=tu-proyecto-id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=tu-proyecto.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123456789012
NEXT_PUBLIC_FIREBASE_APP_ID=1:123456789012:web:abcdef123456
```

3. **Guarda el archivo** (Ctrl+S)

## Paso 3: Reiniciar el Servidor

```bash
# Detén el servidor
Ctrl+C

# Inicia de nuevo
npm run dev
```

## ✅ Verificar

- Abre http://localhost:3000
- Abre la consola del navegador (F12)
- NO deberías ver errores de Firebase

---

**¡Listo!** Firebase está configurado y funcionando.
