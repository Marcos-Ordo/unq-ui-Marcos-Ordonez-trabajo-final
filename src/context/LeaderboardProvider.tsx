import { useEffect, useState, type ReactNode } from "react";
import { LeaderboardContext, type Usuario } from "./LeaderboardContext";
import { Usuarios } from "../utils/esquemas";
import { toast } from "react-toastify";

const CLAVE_STORAGE = "leaderboard";

function cargarUsuarios(): Usuario[] {
    try {
        const guardado = localStorage.getItem(CLAVE_STORAGE);
        if (!guardado)
            return [];
        const resultado = Usuarios.safeParse(JSON.parse(guardado));
        return resultado.success ? resultado.data : [];
    } catch {
        return [];
    }
}

function LeaderboardProvider({ children }: { children: ReactNode }) {

    const [usuarios, setUsuarios] = useState<Usuario[]>(cargarUsuarios);

    useEffect(() => {
        try {
            localStorage.setItem(CLAVE_STORAGE, JSON.stringify(usuarios));
        } catch {
            toast.error("No se pudo guardar el leaderboard");
        }
    }, [usuarios]);

    const agregarUsuario = (nombre: string, puntaje: number) => {
        const usuario: Usuario = { id: crypto.randomUUID(), nombre, puntaje };
        setUsuarios(prev => {
            const i = prev.findIndex(y => usuario.puntaje > y.puntaje);
            return i === -1 ? [...prev, usuario] : prev.toSpliced(i, 0, usuario);
        })
    }

    return (
        <LeaderboardContext value={{ usuarios, agregarUsuario }}>
            {children}
        </LeaderboardContext>
    )
}

export default LeaderboardProvider;
