import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Producto } from '../models/producto';

@Injectable({
  providedIn: 'root',
})
export class ProductosService {

  //Atributos
  private endpoint: string = "http://localhost:8080/api/productos";

  //Constructor
  constructor(private http: HttpClient) {}

  //Getters, setters y otros métodos
  public getAllProductos(): Observable<Producto[]> {
    return this.http.get<Producto[]>(this.endpoint);
  }

}