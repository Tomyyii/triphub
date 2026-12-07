import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { Viaje } from '../../shared/interfaces/viaje.interface';
import { Usuario } from '../../shared/interfaces/usuario.interface';
import { Observable } from 'rxjs';
import { ListaNecesidades } from '../../shared/interfaces/listaNecesidades.interface';

type nuevoViaje = Omit<Viaje,'id'>

@Injectable({
  providedIn: 'root',
})
export class TripService {

  private apiUrl = 'http://localhost:3000/Viajes'


  private http = inject(HttpClient);



  obtenerViajes()
  {
    return this.http.get<Viaje[]>(this.apiUrl);
  }


  obtenerIdUsuario(){

    const usuarioGuardado = localStorage.getItem('usuario');

    if(!usuarioGuardado)
    {
      return null;
    }

    const usuario: Usuario = JSON.parse(usuarioGuardado)

    return usuario.id
  }

  obtenerViajePorId(id:string)
  {
    return this.http.get<Viaje>(`${this.apiUrl}/${id}`)
  }


  guardarViaje(viaje:nuevoViaje)
  {
    return this.http.post<Viaje>(this.apiUrl, viaje);
  }

  obtenerViajesPorId(usuarioId: string)
  {
    return this.http.get<Viaje[]>(`${this.apiUrl}`,
      {
        params:{ usuarioId }
      }
    )
  }

  cancelarViaje(id:string)
  {
    return this.http.patch<Viaje>(`${this.apiUrl}/${id}`,
      {
        estado: 'cancelado'
      }
    );
  }

  guardarLista(id:string, lista:ListaNecesidades)
  {
    return this.http.patch<Viaje>(`${this.apiUrl}/${id}`,
      {
        listaNecesidades: lista
      }
    )
  }

  actualizarViaje(id:string, cambios: Partial<Viaje>)
  {
    return this.http.patch<Viaje>(`${this.apiUrl}/${id}`,
      cambios
    );
  }




}
