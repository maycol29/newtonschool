package com.colegio.inicial;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import java.util.List;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
class InicialApplicationTests {

    @Autowired
    private MockMvc mockMvc;

    @Test
    void contextLoads() {
    }

    @Test
    void allPagesAndSharedStaticAssetsAreAvailable() throws Exception {
        for (String path : List.of("/", "/nosotros", "/propuesta", "/niveles", "/galeria", "/contacto")) {
            mockMvc.perform(get(path)).andExpect(status().isOk());
        }

        mockMvc.perform(get("/css/contacto.css"))
                .andExpect(status().isOk())
                .andExpect(content().contentTypeCompatibleWith("text/css"));
    }

    @Test
    void contactsCanBeCreatedListedAndValidated() throws Exception {
        mockMvc.perform(post("/api/contactos")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"nombre":"Prueba","telefono":"123456789","correo":"prueba@example.com","nivel":"Inicial","mensaje":"Consulta"}
                                """))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.nombre").value("Prueba"));

        mockMvc.perform(get("/api/contactos"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].nombre").value("Prueba"));

        mockMvc.perform(post("/api/contactos")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"nombre":"","telefono":"","correo":"no-es-correo","nivel":"","mensaje":""}
                                """))
                .andExpect(status().isBadRequest());
    }

}
