import { useState, type ReactNode } from "react";
import { JuegoContext } from "./JuegoContext";

function JuegoProvider({ children }: { children: ReactNode }) {

    const [palabrasPrevias, setPalabrasPrevias] = useState<string[]>([]);

    const checkearUltimaIngresada = (palabra: string) => {
        return (palabrasPrevias.at(-1) !== undefined)
            && (palabra.at(0) !== undefined)
            && (palabrasPrevias.at(-1) === palabra.at(0));
    }

    const agregarPalabra = (palabra: string) => {
        setPalabrasPrevias(prev => [...prev, palabra]);
    }

    const reiniciar = () => {
        setPalabrasPrevias([]);
    }

    const checkearPalabra = (palabra: string) => {
        return (palabrasPrevias.includes(palabra)) || checkearUltimaIngresada(palabra);
    }

    return (
        <JuegoContext value={ { palabrasPrevias, agregarPalabra, reiniciar, checkearPalabra } }>
            {children}
        </JuegoContext>
    )
}

export default JuegoProvider;
