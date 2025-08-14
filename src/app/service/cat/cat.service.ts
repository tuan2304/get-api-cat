import { Injectable } from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {CatModel} from '../../models/cat.model';

@Injectable({
  providedIn: 'root'
})
export class CatService {

  constructor(
    private http: HttpClient,
  ) { }

  getCat() {
    return this.http.get<CatModel[]>('https://api.thecatapi.com/v1/images/search?limit=10');
  }

  getCatById(id: string) {
    return this.http.get<CatModel>(`https://api.thecatapi.com/v1/images/${id}`);
  }
}
