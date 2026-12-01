import { useState } from "react";
import { useJuego } from "../../context/JuegoContext";
import InfoJuego from "../atoms/InfoJuego";
import { useNavigate } from "react-router";
import { useLeaderboard } from "../../context/LeaderboardContext";
import { Nombre } from "../../utils/esquemas";
import { toast } from "react-toastify";

function ResumenJuego() {
    const { palabrasPrevias, puntajeActual } = useJuego();
    const { agregarUsuario } = useLeaderboard();
    const [pendiente, setPendiente] = useState(false);
    const navigate = useNavigate();

    const subirPartida = (fd: FormData): void => {
        setPendiente(true);

        const resultado = Nombre.safeParse(fd.get("nombre"));
        if (!resultado.success) {
            resultado.error.issues.forEach(error => toast(error.message));
            setPendiente(false);
            return;
        }

        agregarUsuario(resultado.data, puntajeActual);
        void navigate('/leaderboard');
        setPendiente(false);
    }

    return (
        <>
            <div className="area-jugable-header">
                <InfoJuego dato={puntajeActual} descripcion={"puntaje"} />
                <InfoJuego dato={0} descripcion={"tiempo"} />
                <InfoJuego dato={palabrasPrevias.length} descripcion={"palabras"} />
            </div>
            <hr />
            <form className="area-jugable-form" action={subirPartida}>
                <label>
                    <p>Nombre</p>
                    <input name="nombre" className="area-jugable-form-input" />
                </label>
                <button type="submit" className="area-jugable-form-button" disabled={pendiente}>Enviar</button>
                <button type="button" className="area-jugable-form-button" onClick={() => void navigate('/juego')}>Reintentar</button>
            </form>
        </>
    )
}

export default ResumenJuego;
