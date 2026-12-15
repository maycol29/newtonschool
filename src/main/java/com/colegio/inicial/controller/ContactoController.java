package com.colegio.inicial.controller;

import com.colegio.inicial.dto.ContactoRequest;
import com.colegio.inicial.dto.ContactoResponse;
import com.colegio.inicial.service.ContactoService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/contactos")
public class ContactoController {

    private final ContactoService service;

    public ContactoController(ContactoService service) {
        this.service = service;
    }

    @PostMapping
    public ContactoResponse crear(@Valid @RequestBody ContactoRequest request) {
        return service.crear(request);
    }

    @GetMapping
    public List<ContactoResponse> listar() {
        return service.listar();
    }
}