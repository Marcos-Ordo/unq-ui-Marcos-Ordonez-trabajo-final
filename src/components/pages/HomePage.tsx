import { useNavigate } from "react-router";
import "./styles/Home.css";

function HomePage() {
    const navigate = useNavigate();

    return (
        <div className="page home">
            <h1 className="home-titulo">Palabras Encadenadas</h1>
            <p className="home-descripcion">
                Se juega encadenando palabras una después de la otra.
                La primera palabra puede ser cualquier palabra válida y será la que inicie la cadena.
                A partir de la segunda palabra, cada nueva palabra debe cumplir las siguientes condiciones:
            </p>

            <ul className="home-reglas">
                <li className="home-regla">Debe existir en el diccionario español.</li>
                <li className="home-regla">No puede haber sido utilizada anteriormente durante la partida.</li>
                <li className="home-regla">Debe comenzar con la última letra de la palabra válida anterior.</li>
            </ul>

            <button className="home-boton" onClick={() => void navigate('/juego')}>Jugar</button>
        </div>
    )
}

export default HomePage;
