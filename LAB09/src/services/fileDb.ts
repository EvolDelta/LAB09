import fs from "fs";
import path from "path";
import { Book, DbShape } from "../models/Book";

const dbPath = path.join(process.cwd(), "data", "books.json");

function ensureDb(): DbShape {
  const dir = path.dirname(dbPath);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

  if (!fs.existsSync(dbPath)) {
    const initial: DbShape = { books: [] };
    fs.writeFileSync(dbPath, JSON.stringify(initial, null, 2), "utf-8");
    return initial;
  }

  const txt = fs.readFileSync(dbPath, "utf-8");
  try {
    const obj = JSON.parse(txt) as DbShape;
    if (!obj || !Array.isArray(obj.books)) return { books: [] };
    return obj;
  } catch (err) {
    const initial: DbShape = { books: [] };
    fs.writeFileSync(dbPath, JSON.stringify(initial, null, 2), "utf-8");
    return initial;
  }
}

function writeDb(db: DbShape) {
  const dir = path.dirname(dbPath);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(dbPath, JSON.stringify(db, null, 2), "utf-8");
}

export function readBooks(): Book[] {
  return ensureDb().books;
}

export function addBook(bookName: string): Book {
  const name = (bookName || "").trim();
  if (!name) throw new Error("bookName is required");

  const db = ensureDb();
  const max = db.books.reduce((acc, b) => Math.max(acc, b.bookNo), 0);
  const newBook: Book = { bookNo: max + 1, bookName: name };
  db.books.push(newBook);
  writeDb(db);
  return newBook;
}

export function searchBooks(name: string): Book[] {
  const term = (name || "").trim().toLowerCase();
  if (!term) return ensureDb().books;
  return ensureDb().books.filter((b) => b.bookName.toLowerCase().includes(term));
}

export function deleteBook(bookNo: number): boolean {
  const db = ensureDb();
  const idx = db.books.findIndex((b) => b.bookNo === bookNo);
  if (idx === -1) return false;
  db.books.splice(idx, 1);
  writeDb(db);
  return true;
}
