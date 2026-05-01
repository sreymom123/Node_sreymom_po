const express = require("express");
const dotenv = require("dotenv");

dotenv.config();

const app = express();

// middleware (important)
app.use(express.json());

// import routes
const productRoutes = require("./routes/productRoutes");

// use routes
app.use("/products", productRoutes);

// port from .env
const PORT = process.env.PORT;

// start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});