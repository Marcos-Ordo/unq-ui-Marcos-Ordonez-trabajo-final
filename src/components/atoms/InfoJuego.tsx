import "./styles/InfoJuego.css";

interface InfoJuegoProps {
    dato: string | number;
    descripcion: string;
}

function InfoJuego({ dato, descripcion }: InfoJuegoProps) {
    return (
        <div className="info-juego">
            <p className="info-juego-dato">{dato}</p>
            <p className="info-juego-descripcion">{descripcion}</p>
        </div>
    )
}

export default InfoJuego;
