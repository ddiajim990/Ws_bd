import { Component, Signal } from '@angular/core';
import { ProductosService } from '../servicios/productos-service';
import { Producto } from '../models/producto';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  //Atributos
  public productos: Signal<Producto[]>

  //Constructor
  constructor(private productosService: ProductosService){
    this.productos = toSignal(this.productosService.getAllProductos(), {initialValue: []});
  }

  //Getters y setters
}