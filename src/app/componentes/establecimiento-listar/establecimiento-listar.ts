import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Establecimiento, EstablecimientoModel } from '../../servicios/establecimiento';

@Component({
  selector: 'app-establecimiento-listar',
  imports: [CommonModule],
  templateUrl: './establecimiento-listar.html',
  styleUrl: './establecimiento-listar.css'
})
export class EstablecimientoListar implements OnInit {

  private establecimientoService = inject(Establecimiento);
  
  establecimientos: EstablecimientoModel[] = [];
  cargando = false;
  mensaje = '';
  mensajeTipo: 'success' | 'danger' | 'warning' | '' = '';

  ngOnInit(): void {
    this.cargarEstablecimientos();
  }

  cargarEstablecimientos(): void {
    this.cargando = true;
    this.mensaje = '';

    this.establecimientoService.listarEstablecimientos().subscribe({
      next: (data) => {
        this.establecimientos = data;
        if (data.length === 0) {
          this.mensaje = 'No hay establecimientos registrados aún.';
          this.mensajeTipo = 'warning';
        }
        this.cargando = false;
      },
      error: () => {
        this.mensaje = 'Error al cargar los establecimientos.';
        this.mensajeTipo = 'danger';
        this.cargando = false;
      }
    });
  }

  agregarEstablecimiento(nuevoEstablecimiento: EstablecimientoModel): void {
    this.establecimientos.unshift(nuevoEstablecimiento);
  }
}
