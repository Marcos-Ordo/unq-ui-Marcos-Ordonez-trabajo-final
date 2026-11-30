import EntradaPalabra from "../atoms/EntradaPalabra";
import { useJuego } from "../../context/JuegoContext";
import Temporizador from "../atoms/Temporizador";
import useTemporizador from "../../hooks/useTemporizador";
import { useState } from "react";

function AreaJugable() {

    const { palabrasPrevias } = useJuego();
    const [terminado, setTerminado] = useState(false);
    const { restante, comenzar, pausar, reanudar } = useTemporizador(15, () => setTerminado(true));

    return (
        <>
            <Temporizador restante={restante} />
            <EntradaPalabra
                comenzarTemporizador={comenzar}
                pausarTemporizador={pausar}
                reanudarTemporizador={reanudar}
                bloqueado={terminado}
            />
            {palabrasPrevias.length > 0 && <ol>
                {palabrasPrevias.map(word => {
                    return <li key={word}>{word}</li>
                })}
            </ol>}
        </>
    )
}

export default AreaJugable;
