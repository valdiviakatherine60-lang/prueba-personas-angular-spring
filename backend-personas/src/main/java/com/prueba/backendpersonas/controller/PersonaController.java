package com.prueba.backendpersonas.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.prueba.backendpersonas.models.Persona;
import com.prueba.backendpersonas.service.PersonaService;

// API REST
@RestController

// Define la base de la URL para el controller (http://localhost:8080/personas)
@RequestMapping("/personas")

// Permite solicitudes desde el origen especificado
@CrossOrigin(origins = "http://localhost:4200")

public class PersonaController {

    // Instancia del servicio de personas
    private final PersonaService personaService;

    // Constructor para inyectar el servicio de personas
    public PersonaController(PersonaService personaService) {
        this.personaService = personaService;
    }

    // Endpoint para agregar una nueva persona (POST)
    @PostMapping
    public ResponseEntity<Persona> agregarPersona(@RequestBody Persona persona) {
        Persona personaGuardada = personaService.agregarPersona(persona);
        return ResponseEntity.ok(personaGuardada);
    }

    // Endpoint para listar todas las personas (GET)
    @GetMapping
    public ResponseEntity<List<Persona>> listarPersonas() {
        return ResponseEntity.ok(personaService.listarPersonas());
    }

    // Endpoint para obtener una persona por su ID (GET)
    @GetMapping("/{id}")
    public ResponseEntity<Persona> obtenerPersonaPorId(@PathVariable Long id) {
        // En caso de no encontrar la persona, se devuelve un error
        return personaService.obtenerPersonaPorId(id).map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }

    // Endpoint para eliminar una persona mediante su ID (DELETE)
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminarPersona(@PathVariable Long id) {
        boolean eliminado = personaService.eliminarPersona(id);

        // Si la persona no se encuentra, signnifica que no se pudo eliminar
        if (!eliminado) {
            return ResponseEntity.notFound().build();
        }

        // Sino simplemente se indica que fue correctamente eliminado
        return ResponseEntity.noContent().build();
    }
    
}
