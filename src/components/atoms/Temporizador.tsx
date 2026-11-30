interface TemporizadorProps {
    restante: number;
}

function Temporizador({ restante }: TemporizadorProps) {
    return <p className="temporizador">{restante}s</p>;
}

export default Temporizador;
