# Reflection Questions

## 1. How does TypeScript enforce type safety in this object-oriented program?

TypeScript enforces type safety by requiring variables, properties, method parameters, and return values to have defined data types. In this project, product attributes such as `sku`, `name`, `price`, `weight`, and `fileSize` are assigned specific types like `string` and `number`. This allows TypeScript to detect type-related errors during compilation rather than at runtime. Type safety improves code reliability, reduces bugs, and makes the program easier to maintain because invalid values are caught before execution.

## 2. How did inheritance reduce code duplication for PhysicalProduct and DigitalProduct?

Inheritance reduced code duplication by allowing both `PhysicalProduct` and `DigitalProduct` to inherit common properties and methods from the `Product` base class. Instead of rewriting the `sku`, `name`, `price`, and `displayDetails()` functionality in each subclass, the shared features were defined once in the parent class. Each subclass only implemented the specialized behavior it needed, such as weight handling for physical products and file size handling for digital products, making the code more organized and reusable.

## 3. What are the benefits of using encapsulation and access modifiers (public, private, protected) in this context?

Encapsulation helps protect the internal state of objects by controlling access to their data. Access modifiers such as `public`, `private`, and `protected` make the code more secure and maintainable. Public properties and methods can be accessed anywhere, while private properties like `weight` and `fileSize` can only be accessed within their respective classes. This prevents accidental modification of important data and encourages the use of getter methods to safely expose information. Encapsulation also improves code readability and supports future updates without affecting other parts of the application.

## 4. If you had to add a new type of product (e.g., a SubscriptionProduct), how would polymorphism make this extension straightforward?

Polymorphism would make adding a new product type simple because a `SubscriptionProduct` could extend the `Product` base class and provide its own implementation of methods such as `getPriceWithTax()` and `displayDetails()`. Since the main program works with a collection of `Product` objects, the new product type could be added to the existing array without changing the loop or tax calculation logic. The program would automatically call the correct methods for each product type at runtime, making the system flexible, scalable, and easier to extend.