package com.colegio.inicial.controller;

import jakarta.servlet.http.HttpServletResponse;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class PaginaController {

    @GetMapping("/")
    public String inicio(HttpServletResponse response) {
        setNoCacheHeaders(response);
        return "index";
    }

    @GetMapping("/nosotros")
    public String nosotros() {
        return "nosotros";
    }

    @GetMapping("/propuesta")
    public String propuesta() {
        return "propuesta";
    }

    @GetMapping("/niveles")
    public String niveles() {
        return "niveles";
    }

    @GetMapping("/galeria")
    public String galeria(HttpServletResponse response) {
        setNoCacheHeaders(response);
        return "galeria";
    }

    private void setNoCacheHeaders(HttpServletResponse response) {
        response.setHeader("Cache-Control", "no-store, no-cache, must-revalidate, max-age=0");
        response.setHeader("Pragma", "no-cache");
        response.setDateHeader("Expires", 0);
    }



    @GetMapping("/contacto")
    public String contacto() {
        return "contacto";
    }


}