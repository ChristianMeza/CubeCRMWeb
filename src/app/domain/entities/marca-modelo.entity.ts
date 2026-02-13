export class MarcaModelo {
  constructor(
    public marcaModeloID: number,
    public marca: string,
    public modelo: string,
    public activo: boolean,
    public fechaCreacion: Date
  ) {}
}
