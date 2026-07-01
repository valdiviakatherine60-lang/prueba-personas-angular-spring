import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Personas {
    // URL base para la API de personas (enpoint hacia el backend)
    private apiUrl = 'http://localhost:8080/personas';
    
    constructor(private http: HttpClient) { }

    // Método para agregar una nueva persona a la base de datos
    agregarPersona(persona: any): Observable<any> {
        // Genera un petición http de tipo POST al backend(enpoint) para agregar la persona
        return this.http.post<any>(this.apiUrl, persona);
    }

    // Método para listar todas las personas almacenadas en la memoria del backend
    listarPersonas(): Observable<any[]> {
        // Genera un petición http de tipo GET al backend(enpoint) para obtener la lista de personas
        return this.http.get<any[]>(this.apiUrl);
    }

    // Método para obtener una persona por su ID
    obtenerPersonaPorId(id: number): Observable<any> {
        // Genera un petición http de tipo GET al backend(enpoint) para obtener la persona por su ID
        return this.http.get<any>(`${this.apiUrl}/${id}`);
    }

    // Método para eliminar una persona por su ID
    eliminarPersona(id: number): Observable<void> {
        // Genera un petición http de tipo DELETE al backend(enpoint) para eliminar la persona por su ID
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
