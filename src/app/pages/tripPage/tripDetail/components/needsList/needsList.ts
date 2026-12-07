import { ChangeDetectionStrategy, Component, inject, input, OnInit, signal } from '@angular/core';
import { TripService } from '../../../../../core/services/tripService';
import { ListaNecesidades } from '../../../../../shared/interfaces/listaNecesidades.interface';
import { ItemNecesidad } from '../../../../../shared/interfaces/itemNecesidad.interface';
import { required } from '@angular/forms/signals';
import { Viaje } from '../../../../../shared/interfaces/viaje.interface';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-needs-list',
  imports: [],
  templateUrl: './needsList.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NeedsList implements OnInit{

  tripService = inject(TripService);

  modalCreacion = signal(false);

  nuevoItem = signal('');

  router = inject(ActivatedRoute)
  route = inject(Router)

  id = this.router.snapshot.paramMap.get('id')

  lista = signal<ItemNecesidad[]>([])

  mostrarFormulario = signal(false)

  listaNecesidades = signal<ListaNecesidades>({
    necesidades:[]
  })

  itemNecesidad = signal<ItemNecesidad>({
    completado: false,
    descripcion:''
  })


  ngOnInit(): void {

    if(!this.id)
    {
      return;
    }

    this.tripService.obtenerViajePorId(this.id).subscribe({
      next:(viaje)=>
      {
        if(viaje.listaNecesidades)
        {
          this.listaNecesidades.set(viaje.listaNecesidades)
        }
        this.lista.set(this.listaNecesidades().necesidades)
      },
      error: (error) =>
      {
        console.error('Error al cargar los viajes')
      }
    })
  }


  agregarItem()
  {
    const descripcion = this.nuevoItem().trim()

    if(!descripcion)
    {
      return
    }

    this.lista.update(lista =>[
      ...lista,
      {
        descripcion,
        completado:false
      }

    ])

    this.nuevoItem.set('');
    this.mostrarFormulario.set(false)

  }


  cambiarEstado(indice:number)
  {
    this.lista.update(lista =>
      lista.map((item, i) =>
        i === indice
        ? {...item, completado: !item.completado}
        :item
      )
    );
  }


  eliminarItem(indice:number)
  {
    this.lista.update(lista =>
      lista.filter((_, i) => i !==indice)
    );
  }


  guardarListaViaje()
  {

    if(!this.id)
    {
      return;
    }

    this.listaNecesidades().necesidades= this.lista()

    this.tripService.guardarLista(String(this.id),this.listaNecesidades()).subscribe({
      next:(resp) =>
      {
        console.log('Se guardo la lista exitosamente', resp)
        this.modalCreacion.set(true)
      },
      error:(error) =>{
        console.error('Error al guardar la lista', error)
      }
    })

  }



  continuar()
  {
    this.modalCreacion.set(false);
    this.route.navigate(['/dashboard/trip', this.id])
  }







}
