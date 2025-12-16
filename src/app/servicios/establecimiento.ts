import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface EstablecimientoModel {
  _id?: string;
  nombre: string;
  ubicacion: string;
  telefono: string;
  email: string;
  horario: string;
  fechaRegistro?: Date;
}

@Injectable({
  providedIn: 'root'
})
export class Establecimiento {
  
  private apiUrl = 'https://backend-registroformulario.onrender.com/api-backend-prueba/establecimiento';
  private http = inject(HttpClient);

  crearEstablecimiento(establecimiento: EstablecimientoModel): Observable<EstablecimientoModel> {
    return this.http.post<EstablecimientoModel>(`${this.apiUrl}/crear`, establecimiento);
  }

  listarEstablecimientos(): Observable<EstablecimientoModel[]> {
    return this.http.get<EstablecimientoModel[]>(`${this.apiUrl}/listar`);
  }
}
