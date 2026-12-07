import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from '@angular/core';
import { TripService } from '../../../../../core/services/tripService';
import { ActivatedRoute, Router } from '@angular/router';
import { Viaje } from '../../../../../shared/interfaces/viaje.interface';
import { CountryService } from '../../../../../core/services/countryService';
import { MyCountry } from '../../../../../shared/interfaces/country.interface';
import { City } from '../../../../../shared/interfaces/cityResponse.interface';
import { OpenMeteoService } from '../../../../../core/services/openMeteoService';

@Component({
  selector: 'app-trip-edit',
  imports: [],
  templateUrl: './tripEdit.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})

export class TripEdit implements OnInit{

  tripService = inject(TripService);

  viajeOriginal = signal<Viaje | null>(null);
  viajeEditado = signal<Viaje | null>(null);

  modalCambios = signal(false)

  router = inject(ActivatedRoute);

  id = this.router.snapshot.paramMap.get('id');


  busquedaCiudad = signal('')
  busquedaPais = signal('')


  private countryService = inject(CountryService);

  paises = signal<MyCountry[]>([]);

  paisSeleccionado = signal<MyCountry | null>(null);


  ciudades = signal<City[]>([]);


  ciudadSeleccionada = signal<City | null>(null);

  private cityService = inject(OpenMeteoService);


  route = inject(Router)


  ngOnInit(): void {

    console.log(this.id)

    if(!this.id)
    {
      return
    }

    this.tripService.obtenerViajePorId(this.id).subscribe(
      {
        next: (resp) =>
        {
          this.viajeOriginal.set(resp)
          this.viajeEditado.set(structuredClone(resp));

          this.busquedaCiudad.set(resp.destino.ciudad)
          this.busquedaPais.set(resp.destino.ciudad)
        },
        error: (error) =>{
          console.error('Error al obtener el viaje', error)
        }
      }
    )
  }

  // OPERADOR TERNARIO: Lo utilizamos como si fuera un if mas simplificado, en este caso dice:
  // Si el valor de V existe, entonces creamos un objeto con las propiedades anteriores, cambiando el valor de un campo determinado
  // Si el valor de V no existe, entonces devolvemos el mismo valor

  actualizarCampo(campo: keyof Viaje, valor:string)
  {
    this.viajeEditado.update(v =>
      v ? {...v, [campo]:valor} : v
    )
  }


  guardarCambios()
  {

    const viaje = this.viajeEditado();

    if(!viaje || !this.id)
    {
      return
    }

    this.tripService.actualizarViaje(this.id,viaje).subscribe({
      next: (resp) =>{
        this.viajeOriginal.set(resp)
        this.viajeEditado.set(structuredClone(resp))
        this.modalCambios.set(true)
      },
      error: (error) =>{
        console.error('Error al confirmar los cambios',error)
      }
    })
  }

  descartarCambios()
  {

  }


  continuar()
  {
    this.modalCambios.set(false);
    this.route.navigate(['/dashboard/trip',this.id])
  }






  buscarPais(query:string)
  {
    if(query.length < 2)
    {
      this.paises.set([])
      return;
    }

    this.countryService.searchByCountry(query).subscribe({
      next:(resp) =>{
        this.paises.set(resp);
      },
      error: (error) =>{
        console.error(error)
        this.paises.set([]);
      }
    })
  }

  seleccionarPais(pais: MyCountry)
  {
    this.paisSeleccionado.set(pais);
    this.paises.set([]);
    this.busquedaPais.set(pais.name);

    this.ciudadSeleccionada.set(null);
    this.ciudades.set([]);
    this.busquedaCiudad.set('');
  }




    buscarCiudades(query:string)
    {
      const pais = this.paisSeleccionado();

      if(!pais || query.length < 2 )
      {
        this.ciudades.set([])
        return;
      }

      this.cityService.obtenerCiudades(query,pais.alpha_2).subscribe({
        next: (resp) =>{
          this.ciudades.set(resp?.results ?? []);
          console.log('Ciudad', resp)
        },
        error: (error) =>{
          console.error('Error al obtener las ciudades del pais seleccionado', error);
          this.ciudades.set([]);
        }
      })
    }


  seleccionarCiudad(ciudad: City)
    {
      this.ciudadSeleccionada.set(ciudad);
      this.ciudades.set([])
      this.busquedaCiudad.set(ciudad.name)

      this.guardarDatosDestino();
    }


    guardarDatosDestino()
    {
      const ciudad = this.ciudadSeleccionada()
      const pais = this.paisSeleccionado()

      if(!ciudad || !pais) return;

      this.viajeEditado.update(v =>
        v ?
          {
            ...v,
            destino:{
              ...v.destino,
              ciudad:ciudad.name,
              pais:pais.name,
              latitud: ciudad.latitude,
              longitud: ciudad.longitude
            }
          } : v
      );
    }


}
