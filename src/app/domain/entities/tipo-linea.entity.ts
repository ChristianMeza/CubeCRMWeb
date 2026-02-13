export class TipoLinea {
  constructor(
    public tipoLineaID: number,
    public nombre: string,
    public activo: boolean,
    public fechaCreacion: Date
  ) {}
}
