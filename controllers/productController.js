let products = [
  { id: 1, name: "Laptop" },
  { id: 2, name: "Phone" }
];

// GET all products
const getProducts = (req, res) => {
  res.json(products);
};

// CREATE product
const createProduct = (req, res) => {
  const newProduct = {
    id: products.length + 1,
    name: req.body.name
  };

  products.push(newProduct);

  res.json({
    message: "Product created",
    data: newProduct
  });
};

module.exports = {
  getProducts,
  createProduct
};