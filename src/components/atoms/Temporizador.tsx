import { useEffect, useEffectEvent, useState } from "react";

interface TemporizadorProps {
    segundos: number;
    alTerminar: () => void;
    /** Mientras sea false, el temporizador queda quieto mostrando `segundos`. Al pasar a true empieza a contar. */
    activo?: boolean;
}


function Temporizador({ segundos, alTerminar, activo = true }: TemporizadorProps) {

    const [restante, setRestante] = useState(segundos);

    // Cuando cambia `activo`, se vuelve a partir de `segundos`.
    // Se ajusta durante el render (y no en un efecto) para no mostrar un valor viejo por un instante.
    const [activoPrevio, setActivoPrevio] = useState(activo);
    if (activo !== activoPrevio) {
        setActivoPrevio(activo);
        setRestante(segundos);
    }

    // Siempre llama a la versión más reciente de alTerminar sin reiniciar el intervalo.
    const terminar = useEffectEvent(alTerminar);

    useEffect(() => {
        if (!activo)
            return;

        const fin = Date.now() + segundos * 1000;

        const id = setInterval(() => {
            const quedan = Math.max(0, Math.ceil((fin - Date.now()) / 1000));
            setRestante(quedan);
            if (quedan === 0) {
                clearInterval(id);
                terminar();
            }
        }, 200);

        return () => clearInterval(id);
    }, [segundos, activo]);

    return <p className="temporizador">{restante}s</p>;
}

export default Temporizador;
