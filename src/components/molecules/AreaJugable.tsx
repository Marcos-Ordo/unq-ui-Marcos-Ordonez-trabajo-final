import EntradaPalabra from "../atoms/EntradaPalabra";
import { useJuego } from "../../context/JuegoContext";
import useTemporizador from "../../hooks/useTemporizador";
import InfoJuego from "../atoms/InfoJuego";
import "./styles/AreaJugable.css";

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
            <hr />
            <h3 className="area-jugable-titulo">Palabras previas</h3>
            {palabrasPrevias.length === 0
                ? <p>Acá van las palabras que vas escribiendo ...</p>
                : <ol reversed>
                    {palabrasPrevias.map((word, i) => {
                        if (i > 0)
                            return <li className="area-jugable-palabras-previas" key={word}>{word}</li>

                        return (
                            <li className="area-jugable-palabras-previas area-jugable-palabra-actual" key={word}>
                                {word.slice(0, -1)}
                                <span className="area-jugable-ultima-letra">{word.at(-1)}</span>
                            </li>
                        )
                    })}
                </ol>}
        </div>
    )
}

export default AreaJugable;
