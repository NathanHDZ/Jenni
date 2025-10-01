import { IsEmail, IsNotEmpty, IsString, MinLength } from "class-validator";

export class RegisterAuthDto {
    @IsNotEmpty({ message: "El nombre no debe de ser vacio" })
    @IsString({ message: "El nombre debe de estar en formato de texto" })
    name: string;

    @IsNotEmpty({ message: "El apellido debe de estar en formato de texto" })
    @IsString({ message: "El apellido debe de estar en formato de texto" })
    lastname: string;

    @IsNotEmpty({ message: "El email es obligatorio, no debe estar vacio" })
    @IsString({ message: "El email debe de estar en formato de texto" })
    @IsEmail({}, { message: "El email no es válido" })
    email: string;

    @IsNotEmpty({ message: "El teléfono es obligatorio y no debe ser en formato cadena" })
    @IsString({ message: "El teléfono debe estar en formato de numero" })
    phone: string;

    @IsNotEmpty({ message: "La contraseña es obligatoria" })
    @IsString({ message: "La contraseña debe de estar en formato de texto" })
    @MinLength(6, { message: "La contraseña debe tener al menos 6 caracteres" })
    password: string;
}
