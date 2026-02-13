export class RegionesComuna {
  constructor(
    public regionComunaID: number,
    public region: string,
    public comuna: string,
    public activo: boolean,
    public fechaCreacion: Date
  ) {}
}
  