import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from '@angular/core';
import { Viaje } from '../../shared/interfaces/viaje.interface';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { TripService } from '../../core/services/tripService';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-schedule-page',
  imports: [DatePipe, RouterLink],
  templateUrl: './calendarPage.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SchedulePage implements OnInit{

  viajes = signal<Viaje[]>([]);

  route = inject(ActivatedRoute);

  tripService = inject(TripService)

  mesActual = signal(new Date())

  diaDelMes = signal<Date[]>([]);

  viajeSeleccionado = signal<Viaje | null>(null);


  ngOnInit(): void {
    this.generarCalendario()
    this.obtenerViajes()
  }



  obtenerViajes()
  {

    const idUsuario = this.tripService.obtenerIdUsuario();

    if(!idUsuario)
    {
      return;
    }

    this.tripService.obtenerViajesPorId(idUsuario).subscribe({
      next: (resp) =>{
        this.viajes.set(resp)
      },
      error: (error) =>
      {
        console.error('Error al obtener los viajes', error)
      }
    })

  }



  generarCalendario()
  {
    const fecha = this.mesActual();

    const primerDia = new Date(
      fecha.getFullYear(),
      fecha.getMonth(),
      1
    );

    const ultimoDia = new Date(
      fecha.getFullYear(),
      fecha.getMonth() +1,
      0
    )

    const desplazamiento = (primerDia.getDay() + 6) % 7;

    this.calculoDeCasillas(primerDia,ultimoDia,desplazamiento)

  }


  calculoDeCasillas(primerDia: Date, ultimoDia: Date, desplazamiento:number)
  {
    const dias : Date[] =[];

    const fechaInicio = new Date(primerDia);

    fechaInicio.setDate(primerDia.getDate() - desplazamiento);

    const totalDias = desplazamiento + ultimoDia.getDate();

    const cantidadCasillas = Math.ceil(totalDias / 7) * 7;

    for(let i = 0 ; i < cantidadCasillas; i++)
      {
        const dia = new Date(fechaInicio)

        dia.setDate(fechaInicio.getDate()+ i);

        dias.push(dia)

      }

      this.diaDelMes.set(dias);
  }



  mesAnterior()
  {
    this.mesActual.update(fecha =>
      new Date(
        fecha.getFullYear(),
        fecha.getMonth() - 1,
        1
      )
    )

    this.generarCalendario();
  }

  mesSiguiente()
  {
    this.mesActual.update(fecha =>
      new Date(
        fecha.getFullYear(),
        fecha.getMonth() + 1,
        1
      )
    )

    this.generarCalendario();
  }




  obtenerViajesDelDia(dia: Date): Viaje[] {
    return this.viajes().filter(viaje => {

      if (viaje.estado !== 'activo') return false;

      const inicio = new Date(viaje.fechaInicio + 'T00:00:00');
      const fin = new Date(viaje.fechaFinalizacion + 'T00:00:00');

      return dia >= inicio && dia <= fin;

    });
  }




}
