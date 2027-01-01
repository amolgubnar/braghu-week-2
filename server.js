const express = require("express");

const app = express();
const PORT = 3000;

app.use(express.json());

let products = [
  { id: 1, name: "Laptop", category: "Electronics", price: 50000 },
  { id: 2, name: "Mobile", category: "Electronics", price: 20000 },
  { id: 3, name: "Chair", category: "Furniture", price: 3000 },
];

app.get("/products", (req, res) => {
  const category = req.query.category;

  if (category) {
    const result = products.filter(
      (p) => p.category.toLowerCase() === category.toLowerCase(),
    );
    return res.json(result);
  }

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
  const { name, category, price } = req.body;

  const newProduct = {
    id: products.length > 0 ? Math.max(...products.map((p) => p.id)) + 1 : 1,
    name,
    category,
    price,
  };

  products.push(newProduct);

  res.status(201).json(newProduct);
});

app.put("/products/:id", (req, res) => {
  const product = products.find((p) => p.id === Number(req.params.id));

  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  product.name = req.body.name;
  product.category = req.body.category;
  product.price = req.body.price;

  res.json(product);
});

app.delete("/products/:id", (req, res) => {
  const id = Number(req.params.id);

  const index = products.findIndex((p) => p.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "Product not found" });
  }

  products.splice(index, 1);

  res.json({ message: "Product deleted successfully" });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
