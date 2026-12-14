package com.colegio.inicial.dto;

public record ContactoResponse(
        Long id,
        String nombre,
        String telefono,
        String correo,
        String nivel,
        String mensaje
) {
}