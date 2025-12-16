import { Component, inject, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Establecimiento, EstablecimientoModel } from '../../servicios/establecimiento';

@Component({
  selector: 'app-establecimiento-crear',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './establecimiento-crear.html',
  styleUrl: './establecimiento-crear.css'
})
export class EstablecimientoCrear {

  private establecimientoService = inject(Establecimiento);
  private formBuilder = inject(FormBuilder);
  
  @Output() establecimientoCreado = new EventEmitter<EstablecimientoModel>();

  formulario: FormGroup;
  cargando = false;
  mensaje = '';
  mensajeTipo: 'success' | 'danger' | '' = '';

  constructor() {
    this.formulario = this.formBuilder.group({
      nombre: ['', [Validators.required, Validators.minLength(3)]],
      ubicacion: ['', [Validators.required, Validators.minLength(5)]],
      telefono: ['', [Validators.required, Validators.pattern(/^\+?[0-9\s\-\(\)]{7,}$/)]],
      email: ['', [Validators.required, Validators.email]],
      horario: ['', Validators.required]
    });
  }

  registrarEstablecimiento(): void {
    if (this.formulario.invalid) {
      this.mensaje = 'Por favor, completa todos los campos correctamente.';
      this.mensajeTipo = 'danger';
      return;
    }

    this.cargando = true;
    this.mensaje = '';

    this.establecimientoService.crearEstablecimiento(this.formulario.value).subscribe({
      next: (data) => {
        this.mensaje = 'Establecimiento registrado exitosamente!';
        this.mensajeTipo = 'success';
        this.establecimientoCreado.emit(data);
        this.formulario.reset();
        this.cargando = false;
      },
      error: () => {
        this.mensaje = 'Error al registrar el establecimiento.';
        this.mensajeTipo = 'danger';
        this.cargando = false;
      }
    });
  }

  limpiar(): void {
    this.formulario.reset();
    this.mensaje = '';
  }

  limpiarTodo(): void {
    this.formulario.reset();
    this.mensaje = '';
    this.mensajeTipo = '';
    this.cargando = false;
  }
}
