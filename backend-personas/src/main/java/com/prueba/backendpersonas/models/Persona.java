package com.prueba.backendpersonas.models;

public class Persona {
    // Atributos de la clase Persona
    private Long id;
    private String nombre;
    private String apellido;
    private String email;
    private Integer edad;
    private Long region;
    private Long comuna;

    // Constructor vacío necesario para la deserialización de JSON
    public Persona() {}

    // Constructor con parámetros para inicializar una nueva instancia de Persona
    public Persona(Long id, String nombre, String apellido, String email, Integer edad, Long region, Long comuna) {
        this.id       = id;
        this.nombre   = nombre;
        this.apellido = apellido;
        this.email    = email;
        this.edad     = edad;
        this.region   = region;
        this.comuna   = comuna;
    }

    // Getters y Setters para los atributos de la clase Persona
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getNombre() {
        return nombre;
    }

    public void setNombre(String nombre) {
        this.nombre = nombre;
    }

    public String getApellido() {
        return apellido;
    }

    public void setApellido(String apellido) {
        this.apellido = apellido;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public Integer getEdad() {
        return edad;
    }

    public void setEdad(Integer edad) {
        this.edad = edad;
    }

    public Long getRegion() {
        return region;
    }

    public void setRegion(Long region) {
        this.region = region;
    }

    public Long getComuna() {
        return comuna;
    }

    public void setComuna(Long comuna) {
        this.comuna = comuna;
    }
}
