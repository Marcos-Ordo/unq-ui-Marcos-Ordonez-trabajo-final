import { createContext, use } from "react";

export interface JuegoContextType {
    puntajeActual: number;
    palabrasPrevias: string[];
    agregarPalabra: (palabra: string) => void;
    reiniciar: () => void;
    validarRegla: (palabra: string) => string | null;
}

export const JuegoContext = createContext<JuegoContextType | null>(null);

export function useJuego() {
    const ctx = use(JuegoContext);
    if (!ctx)
        throw new Error("useJuego debe usarse dentro de JuegoProvider");
    return ctx;
}
