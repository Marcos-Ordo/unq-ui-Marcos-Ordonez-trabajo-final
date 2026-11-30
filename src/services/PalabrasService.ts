import axios from "axios";
import { get } from "../utils/api";
import { toast } from "react-toastify";

export interface PalabraValidada { exists: boolean };

const validarEndpoint = "/api/validate";

export async function validarPalabra(palabra: string): Promise<PalabraValidada | null> {
    try {
        return await get<PalabraValidada>(`${validarEndpoint}?word=${encodeURIComponent(palabra)}`);
    } catch (error) {
        if (axios.isAxiosError(error) && error.response?.status === 400) {
            toast.error("No se envió una palabra para validar.");
        } else {
            toast.error("No se pudo validar la palabra.");
        }
        return null;
    }
}
