export class CompaniaDonante {
  constructor(
    public companiaDonantaID: number,
    public nombre: string,
    public activo: boolean,
    public fechaCreacion: Date
  ) {}
}
