export class TipoEntrega {
  constructor(
    public tipoEntregaID: number,
    public nombre: string,
    public activo: boolean,
    public fechaCreacion: Date
  ) {}
}
