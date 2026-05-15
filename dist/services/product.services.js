"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProductService = void 0;
const product_repository_1 = require("../repositories/product.repository");
class ProductService {
    constructor() {
        this.productRepository = new product_repository_1.ProductRepository();
    }
    async getAllProducts() {
        return this.productRepository.getAllProducts();
    }
    async getProductById(id) {
        return this.productRepository.getProductById(id);
    }
    async createProduct(product) {
        return this.productRepository.createProduct(product);
    }
    async updateProduct(id, product) {
        const updated = await this.productRepository.updateProduct(id, product);
        if (!updated)
            return null;
        return this.productRepository.getProductById(id);
    }
    async deleteProduct(id) {
        return this.productRepository.deleteProduct(id);
    }
}
exports.ProductService = ProductService;
