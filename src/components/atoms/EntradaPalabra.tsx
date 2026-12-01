import { useActionState, useState } from "react";
import { validarPalabra } from "../../services/PalabrasService";
import { Palabra } from "../../utils/esquemas";
import { useJuego } from "../../context/JuegoContext";

interface EntradaPalabraProps {
    comenzarTemporizador: () => void;
    pausarTemporizador: () => void;
    reanudarTemporizador: () => void;
}

function EntradaPalabra({ comenzarTemporizador, pausarTemporizador, reanudarTemporizador }: EntradaPalabraProps) {

    const { agregarPalabra, validarRegla } = useJuego();
    const [input, setInput] = useState("");

    const recibirPalabra = async (_errorPrevio: string, fd: FormData): Promise<string> => {
        const resultado = Palabra.safeParse(fd.get("palabra"));
        if (!resultado.success) {
            setInput(""); // Si el input nisiquiera era una palabra, no me interesa mantenerlo
            return resultado.error.issues[0].message;
        }

        const palabra = resultado.data;

        const errorRegla = validarRegla(palabra);
        if (errorRegla)
            return errorRegla;

        pausarTemporizador();
        const respuesta = await validarPalabra(palabra);

        if (!respuesta) {
            reanudarTemporizador();
            return ""; // El error de que la respuesta sea null ya esta manejado.
        }

        if (!respuesta.exists) {
            reanudarTemporizador();
            return "La palabra no existe";
        }

        agregarPalabra(palabra);
        setInput("");
        comenzarTemporizador();
        return "";
    }

    const [error, accion, pendiente] = useActionState(recibirPalabra, "");

    return (
        <>
            <form className="area-jugable-form" action={accion}>
                <input name="palabra"
                    className="area-jugable-form-input"
                    autoComplete="off"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                />
                <button type="submit" className="area-jugable-form-button" disabled={pendiente}>Enviar</button>
            </form>
            <p className="area-jugable-error">{error}</p>
        </>
    )
}

export default EntradaPalabra;
