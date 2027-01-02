const express = require("express");
const morgan = require("morgan");
const cors = require("cors");

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());
app.use(morgan("dev"));

app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

let products = [
  { id: 1, name: "Laptop", category: "Electronics", price: 50000 },
  { id: 2, name: "Mobile", category: "Electronics", price: 20000 },
  { id: 3, name: "Chair", category: "Furniture", price: 3000 },
];

const isValidProduct = ({ name, category, price }) => {
  return (
    name &&
    category &&
    price !== undefined &&
    price !== null &&
    price !== "" &&
    Number.isFinite(Number(price)) &&
    Number(price) >= 0
  );
};

app.get("/products", (req, res) => {
  res.json(products);
});

app.get("/products/:id", (req, res) => {
  const product = products.find((p) => p.id === Number(req.params.id));

  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  res.json(product);
});

app.post("/products", (req, res) => {
  if (!isValidProduct(req.body)) {
    return res.status(400).json({ message: "Invalid product data" });
  }

  const newProduct = {
    id: products.length ? Math.max(...products.map((p) => p.id)) + 1 : 1,
    ...req.body,
    price: Number(req.body.price),
  };

  products.push(newProduct);
  res.status(201).json(newProduct);
});

app.put("/products/:id", (req, res) => {
  const product = products.find((p) => p.id === Number(req.params.id));

  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  if (!isValidProduct(req.body)) {
    return res.status(400).json({ message: "Invalid product data" });
  }

  Object.assign(product, req.body, { price: Number(req.body.price) });
  res.json(product);
});

app.delete("/products/:id", (req, res) => {
  const index = products.findIndex((p) => p.id === Number(req.params.id));

  if (index === -1) {
    return res.status(404).json({ message: "Product not found" });
  }

  products.splice(index, 1);
  res.json({ message: "Product deleted successfully" });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
