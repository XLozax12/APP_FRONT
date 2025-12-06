import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common'; // Necesario para directivas como *ngFor
import { Prueba } from '../../services/prueba';

@Component({
  selector: 'app-prueba-list',
  standalone: true,
  imports: [CommonModule],
  template: `
    <h2>Lista de Pruebas</h2>
    <table *ngIf="pruebas.length > 0">
      <thead>
        <tr>
          <th>ID</th>
          <th>Nombre</th>
          <th>Puesto</th>
        </tr>
      </thead>
      <tbody>
        <tr *ngFor="let prueba of pruebas">
          <td>{{ prueba.id }}</td>
          <td>{{ prueba.nombre }}</td>
          <td>{{ prueba.puesto }}</td>
        </tr>
      </tbody>
    </table>
    <div *ngIf="pruebas.length === 0">
      <p>Cargando datos o no se encontraron registros...</p>
    </div>
  `, // Usamos un template inline para simplificar el ejemplo
  styleUrls: ['./prueba-list.scss']
})
export class PruebaList implements OnInit {
  pruebas: Prueba[] = [];

  // Inyectamos el servicio
  constructor(private prueba: Prueba) { }

  ngOnInit(): void {
    // Suscribirse al Observable del servicio para obtener los datos
    this.prueba.findAll().subscribe({
      next: (data) => {
        this.pruebas = data;
        console.log('Datos cargados desde Spring Boot:', data);
      },
      error: (err) => {
        console.error('Error al conectar con la API:', err);
      }
    });
  }

}
