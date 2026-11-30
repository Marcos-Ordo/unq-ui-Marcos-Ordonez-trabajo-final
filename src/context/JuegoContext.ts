import { createContext, use } from "react";

export interface JuegoContextType {
    palabrasPrevias: string[];
    agregarPalabra: (word: string) => void;
    reiniciar: () => void;
    checkearPalabra: (word: string) => boolean;
}

export const JuegoContext = createContext<JuegoContextType | null>(null);

export function useJuego() {
    const ctx = use(JuegoContext);
    if (!ctx)
        throw new Error("useJuego debe usarse dentro de JuegoProvider");
    return ctx;
}
