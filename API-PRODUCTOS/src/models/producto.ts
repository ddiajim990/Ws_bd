export class Producto {
    
    //Atributos
    constructor(
    private _cantidad: number,
    private _codBarras: string,
    private _fechaLanzamiento: Date,
    private _marca: string,
    private _modelo: string,
    private _precio: number
    ){}

    get cantidad(): number { return this._cantidad; }
    set cantidad(value: number) { this._cantidad = value; }

    get codBarras(): string { return this._codBarras; }
    set codBarras(value: string) { this._codBarras = value; }

    get fechaLanzamiento(): Date { return this._fechaLanzamiento; }
    set fechaLanzamiento(value: Date) { this._fechaLanzamiento = value; }

    get marca(): string { return this._marca; }
    set marca(value: string) { this._marca = value; }

    get modelo(): string { return this._modelo; }
    set modelo(value: string) { this._modelo = value; }
    
    get precio(): number { return this._precio; }
    set precio(value: number) { this._precio = value; }
}