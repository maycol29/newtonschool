package com.colegio.inicial.dto;

public record ContactoRequest(
        String nombre,
        String telefono,
        String correo,
        String nivel,
        String mensaje
) {
}