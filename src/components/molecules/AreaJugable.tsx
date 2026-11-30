import EntradaPalabra from "../atoms/EntradaPalabra";
import { useJuego } from "../../context/JuegoContext";

function AreaJugable() {

    const { palabrasPrevias } = useJuego();

    return (
        <>
            <EntradaPalabra />
            {palabrasPrevias.length > 0 && <ol>
                {palabrasPrevias.map(word => {
                    return <li key={word}>{word}</li>
                })}
            </ol>}
        </>
    )
}

export default AreaJugable;
