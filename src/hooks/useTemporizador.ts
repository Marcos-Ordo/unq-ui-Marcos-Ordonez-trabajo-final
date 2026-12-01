import { useCallback, useEffect, useRef, useState } from "react";

interface HTemporizador {
    restante: number;
    activo: boolean;
    comenzar: () => void;
    pausar: () => void;
    reanudar: () => void;
    reiniciar: () => void;
}

function useTemporizador(segundos: number, alTerminar: () => void): HTemporizador {

    const [restante, setRestante] = useState(segundos);
    const [activo, setActivo] = useState(false);
    // Necesito guardarme la referencia al intervalo para poder pararlo.
    const intervalo = useRef<number | null>(null);
    const fin = useRef(0);
    const pausadoCon = useRef<number | null>(null);

    const alTerminarRef = useRef(alTerminar);
    useEffect(() => {
        alTerminarRef.current = alTerminar;
    }, [alTerminar]);

    const detenerIntervalo = useCallback(() => {
        if (intervalo.current !== null) {
            clearInterval(intervalo.current);
            intervalo.current = null;
        }
    }, []);

    const correr = useCallback((ms: number) => {
        detenerIntervalo();

        fin.current = Date.now() + ms;
        setActivo(true);

        intervalo.current = setInterval(() => {
            const quedan = Math.max(0, Math.ceil((fin.current - Date.now()) / 1000));
            setRestante(quedan);
            if (quedan === 0) {
                detenerIntervalo();
                setActivo(false);
                alTerminarRef.current();
            }
        }, 200);
    }, [detenerIntervalo]);

    // Si por algun motivo se desmonta el componente que utiliza el hook, necesito detener el intervalo para que no quede ejecutando.
    useEffect(() => detenerIntervalo, [detenerIntervalo]);

    // Exportado

    const comenzar = useCallback(() => {
        pausadoCon.current = null;
        setRestante(segundos);
        correr(segundos * 1000);
    }, [segundos, correr]);

    const pausar = useCallback(() => {
        if (intervalo.current === null)
            return;
        detenerIntervalo();
        pausadoCon.current = Math.max(0, fin.current - Date.now());
        setActivo(false);
    }, [detenerIntervalo]);

    const reanudar = useCallback(() => {
        if (pausadoCon.current === null)
            return;
        const ms = pausadoCon.current;
        pausadoCon.current = null;
        correr(ms);
    }, [correr]);

    const reiniciar = useCallback(() => {
        detenerIntervalo();
        pausadoCon.current = null;
        setActivo(false);
        setRestante(segundos);
    }, [segundos, detenerIntervalo]);

    return { restante, activo, comenzar, pausar, reanudar, reiniciar };
}

export default useTemporizador;
