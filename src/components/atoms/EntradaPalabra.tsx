import { useActionState } from "react";
import { validarPalabra } from "../../services/PalabrasService";
import { Palabra } from "../../utils/esquemas";
import { useJuego } from "../../context/JuegoContext";

interface EntradaPalabraProps {
    comenzarJuego: (activo: boolean) => void;
}

function EntradaPalabra({comenzarJuego}: EntradaPalabraProps) {

    const { agregarPalabra, validarRegla } = useJuego();

    const recibirPalabra = async (_errorPrevio: string, fd: FormData): Promise<string> => {
        const resultado = Palabra.safeParse(fd.get("palabra"));
        if (!resultado.success)
            return resultado.error.issues[0].message;

        const palabra = resultado.data;

        const errorRegla = validarRegla(palabra);
        if (errorRegla)
            return errorRegla;

        const respuesta = await validarPalabra(palabra);
        if (!respuesta)
            return ""; // El error de que la respuesta sea null ya esta manejado.

        if (!respuesta.exists)
            return "La palabra no existe";

        agregarPalabra(palabra);
        comenzarJuego(true);
        return "";
    }

    const [error, accion, pendiente] = useActionState(recibirPalabra, "");

    return (
        <>
            <form className="entrada-form" action={accion}>
                <input name="palabra" className="entrada-form-input" />
                <button type="submit" className="entrada-form-button" disabled={pendiente}>Enviar</button>
            </form>
            <p>{error}</p>
        </>
    )
}

export default EntradaPalabra;
