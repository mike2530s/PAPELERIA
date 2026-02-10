# 🚀 Guía Rápida para Subir a GitHub

## ✅ Ya Configurado

Git ya está configurado con:
- **Usuario:** mike2530s
- **Email:** diazriveram05@gmail.com
- **Repositorio:** https://github.com/mike2530s/PAPELERIA.git

## 📋 Comandos para Ejecutar

Ejecuta estos comandos en la terminal (uno por uno):

```bash
# 1. Ver el estado actual
git status

# 2. Si hay archivos sin agregar, agrégalos
git add .

# 3. Hacer commit (si es necesario)
git commit -m "Initial commit - Papelería Miguelon"

# 4. Hacer push
git push -u origin main
```

## 🔑 Autenticación

Cuando hagas `git push`, GitHub te pedirá autenticación:

### Opción 1: Personal Access Token (Recomendado)

1. Ve a GitHub.com (inicia sesión con mike2530s)
2. Click en tu foto de perfil → **Settings**
3. Scroll hasta el final → **Developer settings**
4. **Personal access tokens** → **Tokens (classic)**
5. Click **"Generate new token"** → **"Generate new token (classic)"**
6. Dale un nombre: "Papeleria Deploy"
7. Selecciona permisos:
   - ✅ **repo** (marca todos los checkboxes de repo)
8. Click **"Generate token"**
9. **COPIA EL TOKEN** (solo lo verás una vez)

Cuando hagas `git push`:
- **Username:** `mike2530s`
- **Password:** `pega_el_token_aquí`

### Opción 2: Usar gh CLI (GitHub CLI)

Si tienes GitHub CLI instalado:

```bash
gh auth login
# Sigue las instrucciones
```

## ⚠️ Si Hay Conflictos

Si el repositorio ya tiene contenido en GitHub:

```bash
# Opción A: Forzar push (CUIDADO: sobrescribe todo en GitHub)
git push -u origin main --force

# Opción B: Hacer pull primero y luego push
git pull origin main --allow-unrelated-histories
git push -u origin main
```

## ✅ Verificar

Después del push exitoso:
1. Ve a https://github.com/mike2530s/PAPELERIA
2. Deberías ver todos tus archivos
3. Listo para importar en Vercel

---

**Siguiente paso:** Una vez que el código esté en GitHub, ve a Vercel.com y sigue la guía de deployment.
