import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { catchError, map, Observable, throwError } from 'rxjs';
import { MyPixabayImage } from '../../shared/interfaces/myPixabay.interface';
import { PixabayMapper } from '../mappers/mapper.pixabay';
import { PixabayImage, PixabayResponse } from '../../shared/interfaces/pixabayImage.interface';

const API_URL = 'https://pixabay.com/api/'
const API_KEY = '58440843-1031d74bc33f658bd92154337'

@Injectable({
  providedIn: 'root',
})
export class PixabayService {


  private http = inject(HttpClient);

  searchByName(query:string):Observable<MyPixabayImage[]>
  {
    query = query.toLowerCase();

    return this.http.get<PixabayResponse>(API_URL,
      {
        params:{
            key: API_KEY,
            q:query,
            per_page:10
        }
      }
    )
    .pipe(
      map((pixabayImage) =>
        PixabayMapper.mapPixabayImageToMyPixabayImageArray(pixabayImage.hits)
      ),
      catchError(error =>{
        console.error('ErrorFetching', error)

        return throwError(
          () => new Error('No se pudo obtener imagenes con esa query')
        )
      })
    )
  }





}
