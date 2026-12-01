import { useState } from "react";
import AreaJugable from "../molecules/AreaJugable";
import ResumenJuego from "../molecules/ResumenJuego";
import "./styles/Juego.css";

function JuegoPage() {
    const [terminado, setTerminado] = useState(false);

    const terminar = () => {
        setTerminado(true);
    }

    return (
        <div className="juego">
            {!terminado && <AreaJugable alTerminar={terminar} />}
            {terminado && <ResumenJuego />}
        </div>
    )
}

export default JuegoPage;
