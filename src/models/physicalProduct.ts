import { Product } from "./Product.ts";


export class PhysicalProduct extends Product {
    weight: number;
    
    

    constructor(sku: string, name: string, price: number, weight: number) {
        super(sku, name, price);
        this.weight = weight;
    }
    
    getPriceWithTax(taxRate: number = 0.10): number {
        return this.price * (1 + taxRate); 
    }

  get formattedWeight(): string {
    return `${this.weight} kg`;
  }

}