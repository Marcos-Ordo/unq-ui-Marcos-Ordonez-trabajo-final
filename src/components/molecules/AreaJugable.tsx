import EntradaPalabra from "../atoms/EntradaPalabra";
import { useJuego } from "../../context/JuegoContext";
import useTemporizador from "../../hooks/useTemporizador";
import InfoJuego from "../atoms/InfoJuego";

interface AreaJugableProps {
    alTerminar: () => void;
}

function AreaJugable({ alTerminar }: AreaJugableProps) {

    const { palabrasPrevias, puntajeActual } = useJuego();
    const { restante, comenzar, pausar, reanudar } = useTemporizador(15, alTerminar);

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
