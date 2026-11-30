import { useState, type ReactNode } from "react";
import { JuegoContext } from "./JuegoContext";

function JuegoProvider({ children }: { children: ReactNode }) {

    const [palabrasPrevias, setPalabrasPrevias] = useState<string[]>([]);

    const checkearUltimaIngresada = (word: string) => {
        return (palabrasPrevias.at(-1) !== undefined)
            && (word.at(0) !== undefined)
            && (palabrasPrevias.at(-1) === word.at(0));
    }

    const agregarPalabra = (word: string) => {
        setPalabrasPrevias(prev => [...prev, word]);
    }

    const reiniciar = () => {
        setPalabrasPrevias([]);
    }

    const checkearPalabra = (word: string) => {
        return (palabrasPrevias.includes(word)) || checkearUltimaIngresada(word);
    }

    return (
        <JuegoContext value={{ palabrasPrevias, agregarPalabra, reiniciar, checkearPalabra }}>
            {children}
        </JuegoContext>
    )
}

export default JuegoProvider;
