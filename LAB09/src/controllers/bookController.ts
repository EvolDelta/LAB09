import { Request, Response } from "express";
import * as db from "../services/fileDb";

export function home(req: Request, res: Response) {
  return res.render("index");
}

export function listBooks(req: Request, res: Response) {
  const books = db.readBooks();
  return res.render("books", { books, query: "" });
}

export function searchBooks(req: Request, res: Response) {
  const name = typeof req.query.name === "string" ? req.query.name : "";
  const books = db.searchBooks(name);
  return res.render("books", { books, query: name });
}

export function addBook(req: Request, res: Response) {
  try {
    const body = req.body || {};
    const raw = typeof body.bookName === "string" ? body.bookName : "";
    const bookName = raw.trim();
    if (!bookName) {
      // simple validation: re-render with message
      const books = db.readBooks();
      return res.status(400).render("books", { books, query: "", error: "bookName is required" });
    }

    db.addBook(bookName);
    return res.redirect("/books");
  } catch (err) {
    console.error(err);
    return res.status(500).send("Server error");
  }
}
