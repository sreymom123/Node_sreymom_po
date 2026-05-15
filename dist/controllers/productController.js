"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProductController = void 0;
const base_controller_1 = require("./base.controller");
let products = [
    { id: 1, name: "Laptop", price: 999.99, description: "A high-performance laptop" },
    { id: 2, name: "Phone", price: 699.99, description: "A smartphone with great camera" }
];
class ProductController extends base_controller_1.BaseController {
    constructor() {
        super(...arguments);
        this.getProducts = (req, res) => {
            this.sendSuccess(res, products);
        };
        this.createProduct = (req, res) => {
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
}
exports.ProductController = ProductController;
module.exports = new ProductController();
