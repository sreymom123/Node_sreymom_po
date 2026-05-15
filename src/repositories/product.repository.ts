import { Product, CreateProductInput, UpdateProductInput } from '../models/product.model';

let products: Array<Product & { id: number }> = [
  { id: 1, name: "Laptop", price: 999.99, description: "A high-performance laptop" },
  { id: 2, name: "Phone", price: 699.99, description: "A smartphone with great camera" }
];

export class ProductRepository {
  async getAllProducts(): Promise<Product[]> {
    return [...products];
  }

  async getProductById(id: number): Promise<Product | null> {
    return products.find(p => p.id === id) || null;
  }

  async createProduct(product: CreateProductInput): Promise<Product> {
    const newProduct = {
      id: products.length + 1,
      ...product
    };
    products.push(newProduct);
    return newProduct;
  }

  async updateProduct(id: number, updates: UpdateProductInput): Promise<Product | null> {
    const index = products.findIndex(p => p.id === id);
    if (index === -1) return null;
    products[index] = { ...products[index], ...updates };
    return products[index];
  }

  async deleteProduct(id: number): Promise<boolean> {
    const index = products.findIndex(p => p.id === id);
    if (index === -1) return false;
    products.splice(index, 1);
    return true;
  }
}