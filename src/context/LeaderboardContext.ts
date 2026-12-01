import { createContext, use } from "react";

export type Usuario = {
    id: string;
    nombre: string;
    puntaje: number;
}

export interface LeaderboardContextType {
    usuarios: Usuario[];
    agregarUsuario: (nombre: string, puntaje: number) => void;
}

export const Leaderboardcontext = createContext<LeaderboardContextType | null>(null);

export function useLeaderboard() {
    const ctx = use(Leaderboardcontext);
    if (!ctx)
        throw new Error("useLeaderboard debe usarse dentro de LeaderboardProvider");
    return ctx;
}
