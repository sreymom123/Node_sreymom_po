import { Request, Response } from 'express';
import { BaseController } from './base.controller';

let products = [
  { id: 1, name: "Laptop", price: 999.99, description: "A high-performance laptop" },
  { id: 2, name: "Phone", price: 699.99, description: "A smartphone with great camera" }
];

export class ProductController extends BaseController {
  getProducts = (req: Request, res: Response) => {
    this.sendSuccess(res, products);
  };

  createProduct = (req: Request, res: Response) => {
    const newProduct = {
      id: products.length + 1,
      name: req.body.name,
      price: req.body.price ?? undefined,
      description: req.body.description ?? undefined
    };
    products.push(newProduct);
    this.sendSuccess(res, { message: "Product created", data: newProduct });
  };
}

module.exports = new ProductController();