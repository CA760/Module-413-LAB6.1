import { Product } from "./models/product.js";
import { PhysicalProduct } from "./models/physicalProduct.js";
import { DigitalProduct } from "./models/DigitalProduct.js";
import { calculateTax } from "./utils/taxCalculator.js";

const inventory: Product[] = [
  new PhysicalProduct("PHYS-001", "Mechanical Keyboard", 120.0, 1.2),
  new PhysicalProduct("PHYS-002", "27-inch Monitor", 300.0, 5.4),
  new DigitalProduct("DIGI-001", "TypeScript Mastery eBook", 35.0, 15.5),
  new DigitalProduct("DIGI-002", "UI Icon Pack", 19.99, 240),
];

for (const item of inventory) {
  const finalPrice = calculateTax(item);
  console.log(item.displayDetails());
  console.log(`Final Price (with tax): $${finalPrice.toFixed(2)}\n`);
}

