package com.prueba.backendpersonas.service;

import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

import com.prueba.backendpersonas.models.Persona;

@Service
public class PersonaService {
    // Lista para almacenar las personas en memoria
    private final List<Persona> personas = new ArrayList<>();

    // Contador para asignar IDs únicos a las personas de tipo Long
    private Long contadorId = 1L;

    // Método para agregar una nueva persona a la lista
    public Persona agregarPersona(Persona persona) {
        persona.setId(contadorId);
        contadorId++;

        personas.add(persona);

        return persona;
    }

    // Método para listar todas las personas almacenadas
    public List<Persona> listarPersonas() {
        return personas;
    }

    // Método para obtener una persona por su ID
    public Optional<Persona> obtenerPersonaPorId(Long id) {
        return personas.stream().filter(persona -> persona.getId().equals(id)).findFirst();
    }

    // Método para eliminar una persona por su ID
    public boolean eliminarPersona(Long id) {
        return personas.removeIf(persona -> persona.getId().equals(id));
    }
}
