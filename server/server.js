import express from "express";
import fs from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const PORT = 3000;

// Загружаем данные из db.json
const dbPath = join(__dirname, "db.json");
let db = JSON.parse(fs.readFileSync(dbPath, "utf8"));

// CORS middleware
app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  res.header(
    "Access-Control-Allow-Headers",
    "Origin, X-Requested-With, Content-Type, Accept",
  );
  res.header(
    "Access-Control-Allow-Methods",
    "GET, POST, PUT, DELETE, PATCH, OPTIONS",
  );
  res.header("Access-Control-Expose-Headers", "X-Total-Count");

  if (req.method === "OPTIONS") {
    res.sendStatus(200);
    return;
  }

  next();
});

// Статические файлы
app.use(express.static(join(__dirname, "../public")));

// API endpoint для получения продуктов с фильтрацией, сортировкой и пагинацией
app.get("/products", (req, res) => {
  let products = [...db.products];

  console.log("Request query params:", req.query);

  // Фильтрация по категориям
  if (req.query.categories) {
    const categories = req.query.categories.split(",").filter(Boolean);
    if (categories.length > 0) {
      products = products.filter((p) => categories.includes(p.category));
    }
  }

  // Общее количество после фильтрации (для пагинации)
  const totalCount = products.length;

  // Сортировка
  if (req.query.sort) {
    switch (req.query.sort) {
      case "name_asc":
        products.sort((a, b) => a.name.localeCompare(b.name, "ru"));
        break;
      case "name_desc":
        products.sort((a, b) => b.name.localeCompare(a.name, "ru"));
        break;
      case "price_asc":
        products.sort((a, b) => a.price - b.price);
        break;
      case "price_desc":
        products.sort((a, b) => b.price - a.price);
        break;
    }
  }

  // Пагинация
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 20;
  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + limit;

  products = products.slice(startIndex, endIndex);

  // Устанавливаем заголовок с общим количеством
  res.set("X-Total-Count", totalCount.toString());

  console.log("Filtered and paginated products:", products.length);
  console.log("Total count:", totalCount);

  res.json(products);
});

// Остальные API endpoints для совместимости с json-server
app.get("/products/:id", (req, res) => {
  const product = db.products.find((p) => p.id === parseInt(req.params.id));
  if (product) {
    res.json(product);
  } else {
    res.status(404).json({ error: "Product not found" });
  }
});

app.listen(PORT, () => {
  console.log(`Custom JSON Server is running on http://localhost:${PORT}`);
});
