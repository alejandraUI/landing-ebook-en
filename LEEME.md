# Landing Ebook (Unlocked English) — cómo correrla en tu computador

## Requisitos (una sola vez)

1. Instala **Node.js 22** (versión LTS): https://nodejs.org
2. Abre una terminal y activa pnpm (viene incluido con Node):

   ```
   corepack enable
   ```

   Si eso falla, usa: `npm install -g pnpm`

## Correr la landing

Dentro de esta carpeta:

```
pnpm install
pnpm dev
```

Luego abre en el navegador: **http://localhost:8443**

Los cambios que hagas en `src/App.tsx` se ven al instante (hot reload).

## Otros comandos

- `pnpm build` → genera la versión final en la carpeta `dist/` (para subir a Netlify, Vercel, etc.)
- `pnpm preview` → sirve esa versión final en http://localhost:8443

## ¿Sin pnpm?

También funciona con npm: `npm install` y luego `npm run dev`.

## Importante

- La carpeta `.figma/` es necesaria: `vite.config.ts` lee `.figma/make/site.json`. No la borres.
- Si el puerto 8443 está ocupado, usa otro: `PORT=3000 pnpm dev` (Mac/Linux) o `set PORT=3000 && pnpm dev` (Windows CMD).
- Los botones "Descargar guía + audio" y "Enviar guía gratis" todavía **no descargan ni envían nada**: solo muestran el mensaje de éxito. Hay que conectarlos a un PDF real o a un servicio de email.
