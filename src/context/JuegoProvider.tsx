import { useState, type ReactNode } from "react";
import { JuegoContext } from "./JuegoContext";

const sinTildes = (texto: string) =>
    texto.toLowerCase().normalize("NFD").replace(/\u0301/g, "").normalize("NFC");

function JuegoProvider({ children }: { children: ReactNode }) {

    const [palabrasPrevias, setPalabrasPrevias] = useState<string[]>([]);

    const agregarPalabra = (palabra: string) => {
        setPalabrasPrevias(prev => [...prev, palabra.toLocaleLowerCase()]);
    }

    const reiniciar = () => {
        setPalabrasPrevias([]);
    }

    const validarRegla = (palabra: string): string | null => {
        const normalizada = sinTildes(palabra);

        if (palabrasPrevias.some(previa => sinTildes(previa) === normalizada))
            return "La palabra ya fue utilizada";

        const ultimaLetra = sinTildes(palabrasPrevias.at(-1) ?? "").at(-1);
        
        if (ultimaLetra !== undefined && normalizada.at(0) !== ultimaLetra)
            return `La palabra no respeta la regla de encadenamiento: debe empezar con "${ultimaLetra}"`;

        return null;
    }

    return (
        <JuegoContext value={ { palabrasPrevias, agregarPalabra, reiniciar, validarRegla } }>
            {children}
        </JuegoContext>
    )
}

export default JuegoProvider;
