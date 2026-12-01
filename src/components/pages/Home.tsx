import { useNavigate } from "react-router";

function HomePage() {
    const navigate = useNavigate();

    return (
        <div className="page">
            <h1>Palabras Encadenadas</h1>
            <p>
                Se juega encadenando palabras una despues que la otra
                La primera palabra puede ser cualquier palabra válida y será la que inicie la cadena.

                A partir de la segunda palabra, cada nueva palabra debe cumplir las siguientes condiciones:
            </p>

            <ul>
                <li>Debe existir en el diccionario español.</li>
                <li>No puede haber sido utilizada anteriormente durante la partida.</li>
                <li>Debe comenzar con la última letra de la palabra válida anterior.</li>
            </ul>

            <div>
                <button onClick={() => void navigate('/juego')}>Jugar</button>
            </div>
        </div>
    )
}

export default HomePage;
