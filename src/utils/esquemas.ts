import * as z from "zod";

export const Palabra = z.string("El input no es un texto")
    .nonempty("El input esta vacio")
    .regex(/^[\p{L}]*$/u, { error: "El input contiene digitos o espacios." });
export type Palabra = z.infer<typeof Palabra>;

