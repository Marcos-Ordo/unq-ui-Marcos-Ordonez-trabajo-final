import { useActionState } from "react";
import { validarPalabra } from "../../services/PalabrasService";
import { Palabra } from "../../utils/esquemas";
import { useJuego } from "../../context/JuegoContext";

interface EntradaPalabraProps {
    comenzarTemporizador: () => void;
    pausarTemporizador: () => void;
    reanudarTemporizador: () => void;
    bloqueado: boolean;
}

function EntradaPalabra({ comenzarTemporizador, pausarTemporizador, reanudarTemporizador, bloqueado }: EntradaPalabraProps) {

    const { agregarPalabra, validarRegla } = useJuego();

    const recibirPalabra = async (_errorPrevio: string, fd: FormData): Promise<string> => {
        const resultado = Palabra.safeParse(fd.get("palabra"));
        if (!resultado.success)
            return resultado.error.issues[0].message;

        const palabra = resultado.data;

        const errorRegla = validarRegla(palabra);
        if (errorRegla)
            return errorRegla;

        // Se pausa ANTES de esperar a la API, para que no corra el tiempo durante la consulta.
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
        comenzarTemporizador();
        return "";
    }

    const [error, accion, pendiente] = useActionState(recibirPalabra, "");

    return (
        <>
            <form className="area-jugable-form" action={accion}>
                <input name="palabra" className="area-jugable-form-input" disabled={bloqueado} />
                <button type="submit" className="area-jugable-form-button" disabled={pendiente || bloqueado}>Enviar</button>
            </form>
            <p className="area-jugable-error">{error}</p>
        </>
    )
}

export default EntradaPalabra;
