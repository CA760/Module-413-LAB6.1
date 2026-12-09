export class Product {
    sku: string;
    name: string;
    price: number;
    constructor(sku: string, name: string, price: number) {
        this.sku = sku;
        this.name = name;
        this.price = price;
    }
    displayDetails() {
        return `Details of the product are sku: ${this.sku}, name of product: ${this.name}, and price: ${this.price.toFixed(2)}`;
    }
    getPriceWithTax(taxRate: number = 0): number{
        return this.price * (1 + taxRate);
    }
}
// const item = new Product("sku-1", "laptop", 800);
// console.log(item.getPriceWithTax(6));
//# sourceMappingURL=product.js.map