export class MoneyIDR {
  private constructor(private readonly amount: number) {
    if (!Number.isInteger(amount)) {
      throw new Error('Jumlah Rupiah harus dalam bilangan bulat')
    }
    if (amount < 0) {
      throw new Error('Jumlah Rupiah tidak boleh negatif')
    }
  }

  static fromRupiah(amount: number): MoneyIDR {
    return new MoneyIDR(amount)
  }

  get value(): number {
    return this.amount
  }

  add(other: MoneyIDR): MoneyIDR {
    return new MoneyIDR(this.amount + other.amount)
  }

  multiply(factor: number): MoneyIDR {
    return new MoneyIDR(Math.round(this.amount * factor))
  }

  format(): string {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(this.amount)
  }
}
