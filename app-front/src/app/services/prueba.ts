import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs'

// **Definición de la interfaz (modelo de datos)**
export interface Prueba {
  id: number;
  nombre: string;
  puesto: string;
}

@Injectable({
  providedIn: 'root',
})
export class Prueba {
  // URL de tu API de Spring Boot (Puerto 8090 y ruta /api/pruebas)
  private apiUrl = 'http://localhost:8090/api/pruebas';

  // Inyectar el HttpClient
  constructor(private http: HttpClient) { }

  // Método que hace la petición GET al endpoint del backend
  findAll(): Observable<Prueba[]> {
    return this.http.get<Prueba[]>(this.apiUrl);
  }
}
