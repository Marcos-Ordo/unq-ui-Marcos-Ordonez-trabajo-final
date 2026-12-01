import EntradaPalabra from "../atoms/EntradaPalabra";
import { useJuego } from "../../context/JuegoContext";
import useTemporizador from "../../hooks/useTemporizador";
import { useState } from "react";
import InfoJuego from "../atoms/InfoJuego";

function AreaJugable() {

    const { palabrasPrevias, puntajeActual } = useJuego();
    const [terminado, setTerminado] = useState(false);
    const { restante, comenzar, pausar, reanudar } = useTemporizador(15, () => setTerminado(true));

    return (
        <div className="area-jugable">
            <div className="area-jugable-header">
                <InfoJuego dato={puntajeActual} descripcion={"puntaje"} />
                <InfoJuego dato={restante} descripcion={"tiempo"} />
                <InfoJuego dato={palabrasPrevias.length} descripcion={"palabras"} />
            </div>
            <hr />
            <EntradaPalabra
                comenzarTemporizador={comenzar}
                pausarTemporizador={pausar}
                reanudarTemporizador={reanudar}
                bloqueado={terminado}
            />
            {palabrasPrevias.length > 0 && <ol>
                {palabrasPrevias.map(word => {
                    return <li className="area-jugable-palabras-previas" key={word}>{word}</li>
                })}
            </ol>}
        </div>
    )
}

export default AreaJugable;
