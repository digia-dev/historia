export class IndonesianAddress {
  constructor(
    public readonly province: string,
    public readonly city: string,
    public readonly district: string,
    public readonly subdistrict: string,
    public readonly postalCode: string,
    public readonly detail: string,
    public readonly rt?: string,
    public readonly rw?: string
  ) {}

  toString(): string {
    const parts = [
      this.detail,
      `RT ${this.rt ?? '-'}/RW ${this.rw ?? '-'}`,
      `${this.subdistrict}, ${this.district}`,
      `${this.city}, ${this.province}`,
      this.postalCode,
    ]
    return parts.join(', ')
  }
}
