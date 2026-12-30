# Conjuno landing

Landing en React + Vite para conjuntos que quieren usar Conjuno. No hay registro abierto. El CTA **Agenda una demo** abre un correo a ventas@conjuno.com. Esa dirección se define en `src/content.js`; la de soporte, en `src/legal/datos-empresa.js`.

Este repositorio no publica ni despliega la página.

## Desarrollo

```bash
npm ci
npm run dev
```

Luego abre [http://127.0.0.1:5173/](http://127.0.0.1:5173/).

Pruebas:

```bash
npm test
```

Rutas:

- `/` — inicio: hero, módulos con pantallas reales, cómo funciona, preguntas y demo
- `/funcionalidades` — PQRS, Reservas, Visitantes, Novedades, Correspondencia, Pagos, Parqueaderos, Documentos, Mudanzas y Anuncios
- `/password/reset` — pedir el enlace de restablecimiento, o elegir una contraseña nueva si la URL trae `token`
- `/password/reset?token=…` — el enlace del correo de recuperación
- `/abrir` — respaldo web de los botones de correo que abren la app si está instalada
- `/terms` — términos y condiciones
- `/privacy` — política de privacidad
- `/refunds` — política de devoluciones
- `/.well-known/assetlinks.json` — asociación Android App Links
- `/.well-known/apple-app-site-association` — Universal Links de iOS, solo `/abrir`

## Producción (para un deploy posterior)

```bash
npm ci
npm run build
```

| Campo | Valor |
|-------|--------|
| Comando de build | `npm ci && npm run build` |
| Directorio de salida | `dist` |

`npm run build` escribe la SPA en `dist/` y copia `index.html` a `dist/funcionalidades/index.html`, `dist/funcionalidades.html`, `dist/password/reset/index.html`, `dist/password/reset.html`, `dist/abrir/index.html` y `dist/abrir.html`, y genera `/terms`, `/privacy` y `/refunds` igual, con título, descripción y texto propios, para que un sitio estático pueda servir esas rutas. `public/.well-known/assetlinks.json` y `public/.well-known/apple-app-site-association` se copian a `dist/.well-known/`. El archivo de Apple no lleva extensión.

Vista previa local del build:

```bash
npm run preview
```

## Textos legales

Los textos están en `src/legal/*.md` y se convierten a HTML durante el build. Los datos de la empresa se llenan una sola vez en `src/legal/datos-empresa.js` y se aplican a las tres páginas.

Mientras quede algún `[POR COMPLETAR: …]`, `npm run build` falla y muestra cuáles faltan. Para ver las páginas en local con los marcadores a la vista:

```bash
npm run build:preview
npm run preview:legal
```

La vista previa queda en `dist-preview/`, no en `dist/`, y no se debe publicar. `npm run dev` también muestra los marcadores.

## Diseño y movimiento

Marca: lockup horizontal real, Inter, petróleo `#0F666B` / `#084B55`. El movimiento usa Motion. Respeta `prefers-reduced-motion`. El contenido permanece visible si la animación no corre. No hay precios, cifras de clientes ni testimonios.
