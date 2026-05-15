import { ProductRepository } from '../repositories/product.repository';
import { Product, CreateProductInput, UpdateProductInput } from '../models/product.model';

export class ProductService {
  private productRepository: ProductRepository;

  constructor() {
    this.productRepository = new ProductRepository();
  }

  async getAllProducts(): Promise<Product[]> {
    return this.productRepository.getAllProducts();
  }

  async getProductById(id: number): Promise<Product | null> {
    return this.productRepository.getProductById(id);
  }

  async createProduct(product: CreateProductInput): Promise<Product> {
    return this.productRepository.createProduct(product);
  }

  async updateProduct(id: number, product: UpdateProductInput): Promise<Product | null> {
    const updated = await this.productRepository.updateProduct(id, product);
    if (!updated) return null;
    return this.productRepository.getProductById(id);
  }

  async deleteProduct(id: number): Promise<boolean> {
    return this.productRepository.deleteProduct(id);
  }
}