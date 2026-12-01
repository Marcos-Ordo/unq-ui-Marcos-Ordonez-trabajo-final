import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv, type Plugin } from 'vite'

const REQUIRED_ENV = ["VITE_API_URL"]

function mockApi(): Plugin {
    return {
        name: 'mock-api',
        configureServer(server) {
            server.middlewares.use('/api/validate', (req, res) => {
                const word = new URL(req.url ?? '', 'http://localhost').searchParams.get('word');
                res.setHeader('Content-Type', 'application/json');
                if (!word) {
                    res.statusCode = 400;
                    res.end(JSON.stringify({ error: 'Invalid request' }));
                    return;
                }
                res.end(JSON.stringify({ exists: true }));
            });
        },
    };
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, process.cwd());
    const useMock = env.VITE_MOCK_API === "true";

    const missing = REQUIRED_ENV.filter((key) => !env[key]);
    if (!useMock && missing.length > 0) {
        throw new Error(
            `Faltan variables de entorno: ${missing.join(", ")}.\n`
        );
    }

    return {
        plugins: [react(), ...(useMock ? [mockApi()] : [])],
    };
});
