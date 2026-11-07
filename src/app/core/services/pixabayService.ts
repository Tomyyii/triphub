import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

const API_URL = 'https://pixabay.com/api/'
const API_KEY = '58440843-1031d74bc33f658bd92154337'

@Injectable({
  providedIn: 'root',
})
export class PixabayService {


  private http = inject(HttpClient);






}
