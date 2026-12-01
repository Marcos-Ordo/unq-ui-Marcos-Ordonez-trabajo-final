import { useState } from "react";
import AreaJugable from "../molecules/AreaJugable";
import ResumenJuego from "../molecules/ResumenJuego";

function JuegoPage() {
    const [terminado, setTerminado] = useState(false);

    const terminar = () => {
        setTerminado(true);
    }

    return (
        <>
            {!terminado && <AreaJugable alTerminar={terminar} />}
            {terminado && <ResumenJuego />}
        </>
    )
}

export default JuegoPage;
