/// <reference types="vite/client" />

// Tipado de las variables de entorno. Sin esto, import.meta.env.VITE_* es `any`.
interface ImportMetaEnv {
    readonly VITE_API_URL: string;
}

interface ImportMeta {
    readonly env: ImportMetaEnv;
}
