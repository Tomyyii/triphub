import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Viaje } from '../../shared/interfaces/viaje.interface';
import { TripService } from '../../core/services/tripService';

@Component({
  selector: 'app-trip-page',
  imports: [RouterLink],
  templateUrl: './tripPage.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TripPage implements OnInit{

  viajes = signal<Viaje[]>([]);

  tripService = inject(TripService);

  obtenerViajes(query: string)
  {
    this.tripService.obtenerViajesPorId(query).subscribe({
      next:(resp) =>{
        this.viajes.set(resp)
      },error: (error) =>{
        console.error('Error al obtener los viajes', error)
      }
    })
  }

ngOnInit(): void {

  const idUsuario = this.tripService.obtenerIdUsuario();

  if(!idUsuario)
  {
    return;
  }

  this.obtenerViajes(String(idUsuario));
  console.log(this.viajes())

}






}
