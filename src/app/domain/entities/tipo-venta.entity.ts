export class TipoVenta {
  constructor(
    public tipoVentaID: number,
    public nombre: string,
    public activo: boolean,
    public fechaCreacion: Date
  ) {}
}
