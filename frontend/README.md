# WebAristaSystems Frontend

Aplicación frontend construida con **Vite 5**, **React 18** y **TypeScript 5**.

## Requisitos

- Node.js 18+ (probado con Node 24)
- npm 9+

## Comandos

```bash
# Instalar dependencias
npm install

# Servidor de desarrollo (http://localhost:5173)
npm run dev

# Build de producción (genera dist/)
npm run build

# Previsualizar el build de producción
npm run preview

# Verificación de tipos sin emitir archivos
npm run typecheck
```

## Estructura

```
frontend/
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── README.md
└── src/
    ├── main.tsx        # Punto de entrada de React
    ├── App.tsx         # Componente raíz
    ├── App.css         # Estilos base
    └── vite-env.d.ts   # Tipos de Vite
```

## Proxy del backend

`vite.config.ts` redirige todas las peticiones a `/api` hacia el backend
placeholder en `http://localhost:3000`:

```ts
server: {
  proxy: {
    '/api': {
      target: 'http://localhost:3000',
      changeOrigin: true,
      secure: false,
    },
  },
}
```

Cambia `target` cuando el backend real esté disponible. Mientras el backend no
esté en ejecución, la página de inicio mostrará el estado
`Backend no disponible (modo placeholder)` sin romper la aplicación.
