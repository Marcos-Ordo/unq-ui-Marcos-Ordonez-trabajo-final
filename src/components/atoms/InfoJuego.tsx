interface InfoJuegoProps {
    dato: string | number;
    descripcion: string;
}

function InfoJuego({ dato, descripcion }: InfoJuegoProps) {
    return (
        <div>
            <p>{dato}</p>
            <p>{descripcion}</p>
        </div>
    )
}

export default InfoJuego;
