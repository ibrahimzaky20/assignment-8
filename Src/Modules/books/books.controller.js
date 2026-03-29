import { Router } from "express";
import {
  aggregateBooksAfter2000,
  aggregateBooksFields,
  aggregateJoinBooksLogs,
  aggregateUnwindGenres,
  createIndexBooksCollection,
  deleteBooksBefore,
  getBookByGenre,
  getBookByTitle,
  getBookByYear,
  getBooksExclude,
  getBooksSkipLimit,
  getIntegerYear,
  insertMultipleBooks,
  insertNewBookExplicit,
  updateBookByTitle,
} from "./books.service.js";
import { booksCollectionInit } from "../../DB/collections/books.collection.js";

export const router = Router();

router.get("/", (req, res, next) => {
  res.status(200).send("Connected to books endpoint ➡️➡️");
});

// Get books by title
router.get("/title", async (req, res, next) => {
  const title = req.query.title;
  try {
    const book = await getBookByTitle(title);
    res.status(200).json(book);
  } catch (error) {
    next(error);
  }
});
// get books by year
router.get("/year", async (req, res, next) => {
  try {
    let { from, to } = req.query;
    from = parseInt(from);
    to = parseInt(to);

    if (isNaN(from) || isNaN(to)) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid year query parameters" });
    }

    const startDate = new Date(Date.UTC(from - 1, 0, 1, 0, 0, 0));
    const endDate = new Date(Date.UTC(to + 1, 0, 1, 0, 0, 0));

    console.log("Filtering books from", startDate, "to", endDate);

    const books = await getBookByYear(startDate, endDate);

    res.status(200).json({ success: true, count: books.length, books });
  } catch (error) {
    next(error);
  }
});

router.get("/year-int", async (req, res, next) => {
  try {
    const books = await getIntegerYear();
    res.status(200).json(books);
  } catch (error) {
    next(error);
  }
});
// get books exclude genre
router.get("/exclude-genre", async (req, res, next) => {
  const { genre } = req.body;
  try {
    const books = await getBooksExclude(genre);
    res.status(200).json(books);
  } catch (error) {
    next(error);
  }
});
// get books by genre
router.get("/genre", async (req, res, next) => {
  const { genre } = req.query;
  try {
    const books = await getBookByGenre(genre);
    res.status(200).json(books);
  } catch (error) {
    next(error);
  }
});
// get books skip and limit
router.get("/skip-limit", async (req, res, next) => {
  try {
    const books = await getBooksSkipLimit();
    res.status(200).json(books);
  } catch (error) {
    next(error);
  }
});
// Books Insertions
router.post("/", async (req, res, next) => {
  const { title, author, content, genre } = req.body;
  try {
    const newBook = await insertNewBookExplicit(title, author, content, genre);
    res.status(201).json(newBook);
  } catch (error) {
    next(error);
  }
});

router.post("/batch", async (req, res, next) => {
  const arr = req.body.arr;
  if (!Array.isArray(arr) || arr.length === 0) {
    return res.status(400).json({
      success: false,
      message: "Request body must be a non-empty array",
    });
  }
  try {
    const newBooks = await insertMultipleBooks(arr);
    res.status(201).json(newBooks);
  } catch (error) {
    next(error);
  }
});
// Books Update
router.patch("/:title", async (req, res, next) => {
  const { title } = req.params;
  const date = new Date();
  date.setFullYear(2022);

  try {
    const updateBook = await updateBookByTitle(title, date);
    res.status(200).json(updateBook);
  } catch (error) {
    next(error);
  }
});

// aggregation
router.get("/aggregate1", async (req, res, next) => {
  try {
    const books = await aggregateBooksAfter2000();
    res.status(200).json({ success: true, data: books });
  } catch (error) {
    next(error);
  }
});

router.get("/aggregate2", async (req, res, next) => {
  try {
    const books = await aggregateBooksFields();
    res.status(200).json({ books });
  } catch (error) {
    next(error);
  }
});
router.get("/aggregate3", async (req, res, next) => {
  try {
    const books = await aggregateUnwindGenres();
    res.status(200).json({ books });
  } catch (error) {
    next(error);
  }
});

router.get("/aggregate4", async (req, res, next) => {
  try {
    const data = await aggregateJoinBooksLogs();
    res.status(200).json({data});
  } catch (error) {
    next(error);
  }
});
// Books Delete
router.delete("/before-year", async (req, res, next) => {
  const {date} = req.query;
  try {
    const books = await deleteBooksBefore(date);
    res.status(200).json(books);
  } catch (error) {
    next(error);
  }
});
// Creating collection
router.post("/collection/books", async (req, res, next) => {
  try {
    const booksCollection = await booksCollectionInit();
    res.status(200).json(booksCollection);
  } catch (error) {
    next(error);
  }
});

router.post("/collection/books/index", async (req, res, next) => {
  try {
    const index = await createIndexBooksCollection();
    res.status(200).json(index);
  } catch (error) {
    next(error);
  }
});
