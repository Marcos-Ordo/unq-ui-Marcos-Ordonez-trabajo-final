import { useState } from "react";
import AreaJugable from "../molecules/AreaJugable";
import ResumenJuego from "../molecules/ResumenJuego";
import "./styles/Juego.css";

function JuegoPage() {
    const [terminado, setTerminado] = useState(false);

    return (
        <div className="juego">
            {!terminado && <AreaJugable alTerminar={() => setTerminado(true)} />}
            {terminado && <ResumenJuego />}
        </div>
    )
}

export default JuegoPage;
