export class Product {
  constructor(
    public readonly id: string,
    public name: string,
    public description: string,
    public category: 'signature' | 'vault',
    public basePrice: number,
    public sizes: Array<{ size: '30ml' | '50ml' | '100ml'; price: number }>,
    public notes: { top: string[]; middle: string[]; base: string[] },
    public olfactiveFamily: string,
    public isActive: boolean = true,
    public stock: number = 0,
    public images: string[],
    public createdAt: Date = new Date(),
    public updatedAt: Date = new Date()
  ) {}
}
