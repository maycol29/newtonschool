package com.colegio.inicial.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record ContactoRequest(
        @NotBlank(message = "El nombre es obligatorio")
        @Size(max = 100, message = "El nombre no puede superar los 100 caracteres")
        String nombre,
        @NotBlank(message = "El telefono es obligatorio")
        @Size(max = 30, message = "El telefono no puede superar los 30 caracteres")
        String telefono,
        @NotBlank(message = "El correo es obligatorio")
        @Email(message = "El correo no tiene un formato valido")
        @Size(max = 150, message = "El correo no puede superar los 150 caracteres")
        String correo,
        @NotBlank(message = "El nivel es obligatorio")
        @Size(max = 100, message = "El nivel no puede superar los 100 caracteres")
        String nivel,
        @Size(max = 1000, message = "El mensaje no puede superar los 1000 caracteres")
        String mensaje
) {
}