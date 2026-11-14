import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Viaje } from '../../../shared/interfaces/viaje.interface';
import { TripService } from '../../../core/services/tripService';

@Component({
  selector: 'app-trip-detail',
  imports: [RouterLink],
  templateUrl: './tripDetail.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TripDetail {

  viaje = signal<Viaje | null>(null);
  error = signal(false);
  cargando = signal(true);

  modalCancelacion = signal(false);

  tripService = inject(TripService)

  private route = inject(ActivatedRoute)

  private router = inject(Router)

  ngOnInit():void{

    const id = this.route.snapshot.paramMap.get('id');
    console.log(id)


    if(!id)
    {
      this.error.set(true)
      this.cargando.set(false)
      return;
    }

    this.tripService.obtenerViajePorId(id).subscribe({
      next:(resp) =>{
        this.viaje.set(resp)
        this.cargando.set(false)
      },
      error: (error) =>{
        console.error('Error al obtener el viaje', error)
        this.error.set(true);
        this.cargando.set(false);
      }
    })




  }


  calcularDuracion(inicio: string, fin: string): number
  {
  const fechaInicio = new Date(inicio + 'T00:00:00');
  const fechaFin = new Date(fin + 'T00:00:00');

  const diferencia = fechaFin.getTime() - fechaInicio.getTime();

  return Math.ceil(diferencia / (1000 * 60 * 60 * 24));
  }

  cancelarViaje()
  {
    const id = this.viaje()?.id;

    if(!id)
    {
      return;
    }

    this.tripService.cancelarViaje(String(id)).subscribe({
      next: (resp) =>{
        this.viaje.set(resp)
        this.modalCancelacion.set(true);
      },
      error:(error) =>{
        console.error('Error al cancelar el viaje', error);
      }
    })
  }

  continuar()
  {
    this.modalCancelacion.set(false);
    this.router.navigate(['/dashboard/trip'])
  }



}
