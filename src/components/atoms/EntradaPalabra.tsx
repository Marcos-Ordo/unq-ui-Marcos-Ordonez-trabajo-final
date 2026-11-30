import { validarPalabra } from "../../services/PalabrasService";
import { toast } from "react-toastify";
import { Palabra } from "../../utils/esquemas";
import { useJuego } from "../../context/JuegoContext";

function EntradaPalabra() {

    const { agregarPalabra, checkearPalabra } = useJuego();

    const recibirPalabra = (fd: FormData) => {
        const resultado = Palabra.safeParse(fd.get("palabra"));

        if (!resultado.success) {
            resultado.error.issues.forEach((issue) => toast.error(issue.message));
            return;
        }

        const palabra = resultado.data;

        if (checkearPalabra(palabra)) {
            toast.error("La palabra ya fue dada");
            return;
        }

        validarPalabra(palabra).then((respuesta) => {
            if (!respuesta)
                return; // El error de que la respuesta sea null ya esta manejado.

            if (respuesta.exists) {
                toast.success("La palabra existe!");
                agregarPalabra(palabra);
            } else {
                toast.error("La palabra no existe!");
            }
        });
    }

    return (
        <>
            <form className="entrada-form" action={recibirPalabra}>
                <input name="palabra" className="entrada-form-input" />
                <button type="submit" className="entrada-form-button">Enviar</button>
            </form>
            <p className="entrada-error"></p>
        </>
    )
}

export default EntradaPalabra;
