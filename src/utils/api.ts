import axios from "axios";
import config from "../config";
import { toast } from "react-toastify";

const api = axios.create({
    baseURL: config.API_URL,
});

export async function get<Any>(url: string): Promise<Any | null> {
    try {
        const { data } = await api.get<Any>(url, {
            timeout: 5000,
        });
        return data;
    } catch (error) {
        if (axios.isAxiosError(error)) {
            if (!error.response || error.response.status >= 500) {
                console.log(error);
                toast.error('Error inesperado ...');
                return null;
            }
        }
        throw error;
    }
}
