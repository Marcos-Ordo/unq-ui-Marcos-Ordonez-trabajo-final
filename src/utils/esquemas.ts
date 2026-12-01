import * as z from "zod";

export const Palabra = z.string("El input no es un texto")
    .nonempty("El input esta vacio")
    .regex(/^[\p{L}]*$/u, { error: "El input contiene digitos o espacios." });

export const Nombre = z.string("El nombre no es un texto")
    .trim()
    .nonempty("El nombre no puede ser vacio")
    .max(16, "El nombre no puede ser de más de 16 caracteres");

export const Usuarios = z.array(
    z.object({
        id: z.string().default(() => crypto.randomUUID()),
        nombre: Nombre,
        puntaje: z.number("El puntaje no es un numero")
            .int("El puntaje no es un entero")
            .nonnegative("El puntaje es negativo"),
    })
);
