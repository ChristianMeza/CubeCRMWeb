export class Plan {
  constructor(
    public planID: number,
    public tipoLinea: string,
    public planMovil: string,
    public precioRegular: string,
    public precioFinal: string,
    public codigoDescuento: string,
    public activo: boolean,
    public fechaCreacion: Date
  ) {}
}
