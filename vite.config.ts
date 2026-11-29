import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'

const REQUIRED_ENV = ["VITE_API_URL"]

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, process.cwd());

    const missing = REQUIRED_ENV.filter((key) => !env[key]);
    if (missing.length > 0) {
        throw new Error(
            `Faltan variables de entorno: ${missing.join(", ")}.\n`
        );
    }

    return {
        plugins: [react()],
    };
});
