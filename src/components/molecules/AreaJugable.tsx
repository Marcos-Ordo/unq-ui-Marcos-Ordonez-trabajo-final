import EntradaPalabra from "../atoms/EntradaPalabra";
import { useJuego } from "../../context/JuegoContext";
import Temporizador from "../atoms/Temporizador";
import { useState } from "react";

function AreaJugable() {

    const { palabrasPrevias } = useJuego();
    const [activo, setActivo] = useState(false);

    const comenzarJuego = (activo: boolean) => {
        setActivo(_prev => activo);
    }

    return (
        <>
            <Temporizador segundos={15} alTerminar={() => { } } activo={activo} />
            <EntradaPalabra comenzarJuego={comenzarJuego} />
            {palabrasPrevias.length > 0 && <ol>
                {palabrasPrevias.map(word => {
                    return <li key={word}>{word}</li>
                })}
            </ol>}
        </>
    )
}

export default AreaJugable;
