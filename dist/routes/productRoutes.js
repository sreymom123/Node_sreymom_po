"use strict";
const express = require("express");
const router = express.Router();
const productController = require("../controllers/productController");
console.log('ProductController:', productController);
console.log('getProducts type:', typeof productController.getProducts);
console.log('createProduct type:', typeof productController.createProduct);
// GET all products
router.get("/", productController.getProducts);
// CREATE product
router.post("/", productController.createProduct);
module.exports = router;
