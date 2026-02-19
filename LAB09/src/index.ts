import express from "express";
import path from "path";
import { home, listBooks, searchBooks, addBook } from "./controllers/bookController";

const app = express();
const PORT = process.env.PORT || 3000;

app.set("views", path.join(process.cwd(), "src", "views"));
app.set("view engine", "ejs");

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(process.cwd(), "public")));

app.get("/", home);
app.get("/books", listBooks);
app.get("/books/search", searchBooks);
app.post("/books", addBook);

app.listen(PORT, () => {
  console.log(`Server running: http://localhost:${PORT}`);
});
