package com.colegio.inicial.service;

import com.colegio.inicial.dto.ContactoRequest;
import com.colegio.inicial.dto.ContactoResponse;
import com.colegio.inicial.model.Contacto;
import com.colegio.inicial.repository.ContactoRepository;
import org.springframework.stereotype.Service;

@Service
public class ContactoService {

    private final ContactoRepository repository;

    public ContactoService(ContactoRepository repository) {
        this.repository = repository;
    }

    public ContactoResponse crear(ContactoRequest request) {

        Contacto contacto = new Contacto();

        contacto.setNombre(request.nombre());
        contacto.setTelefono(request.telefono());
        contacto.setCorreo(request.correo());
        contacto.setNivel(request.nivel());
        contacto.setMensaje(request.mensaje());

        Contacto guardado = repository.save(contacto);

        return convertirResponse(guardado);
    }

    private ContactoResponse convertirResponse(Contacto contacto) {

        return new ContactoResponse(
                contacto.getId(),
                contacto.getNombre(),
                contacto.getTelefono(),
                contacto.getCorreo(),
                contacto.getNivel(),
                contacto.getMensaje()
        );
    }
}