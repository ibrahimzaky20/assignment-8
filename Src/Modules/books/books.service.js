import { dbName } from "../../DB/db.connection.js";

export async function insertNewBookExplicit(title, author, content, genre) {
  try {
    const date = new Date();
    const book = await dbName
      .collection("Books")
      .insertOne({ title, author, date, content, genre });
    return book;
  } catch (error) {
    throw error;
  }
}

export async function insertMultipleBooks(arr) {
  const booksWithDate = arr.map((book) => ({
    ...book,
    date: book.date ?? new Date(),
  }));
  try {
    const books = dbName.collection("Books").insertMany(booksWithDate);
    return books;
  } catch (error) {
    throw error;
  }
}

export async function createIndexBooksCollection() {
  try {
    const result = await dbName
      .collection("Books")
      .createIndex({ title: 1 }, { unique: true });
    return result;
  } catch (error) {
    throw error;
  }
}

export async function updateBookByTitle(title, date) {
  try {
    const result = await dbName
      .collection("Books")
      .updateOne({ title: title }, { $set: { date } });

    if (result.matchedCount === 0) {
      const err = new Error("This book does not exist");
      err.statusCode = 404;
      throw err;
    }

    return {
      success: result.acknowledged,
      modifiedCount: result.modifiedCount,
      message: "Book title updated successfully",
    };
  } catch (error) {
    if (error.code === 11000) {
      error.message = "Book title already exists";
      error.statusCode = 409;
    }
    throw error;
  }
}

export async function getBookByTitle(title) {
  try {
    const book = await dbName.collection("Books").findOne({ title });
    if (!book) {
      const err = new Error("This book is not exist");
      err.statusCode = 404;
      throw err;
    }
    return book;
  } catch (error) {
    throw error;
  }
}

export async function getBookByYear(startDate, endDate) {
  try {
    const books = await dbName
      .collection("Books")
      .find({ date: { $gte: startDate, $lt: endDate } })
      .toArray();

    if (books.length === 0) {
      const err = new Error("There are no books in this year range");
      err.statusCode = 404;
      throw err;
    }

    return books;
  } catch (error) {
    throw error;
  }
}

export async function getBookByGenre(genre) {
  try {
    const books = await dbName.collection("Books").find({ genre }).toArray();
    if (!books) {
      const err = new Error("There is no books found in this genre");
      err.statusCode = 404;
      throw err;
    }
    return books;
  } catch (error) {
    throw error;
  }
}

export async function getBooksSkipLimit() {
  try {
    const books = await dbName
      .collection("Books")
      .find()
      .sort({ date: -1 })
      .skip(2)
      .limit(3)
      .toArray();
    if (!books) {
      const err = new Error("There is no books");
      err.statusCode = 404;
      throw err;
    }
    return books;
  } catch (error) {
    throw error;
  }
}

export async function getIntegerYear() {
  try {
    const books = await dbName
      .collection("Books")
      .find({ date: { $type: "int" } })
      .toArray();
    if (!books) {
      const err = new Error("There is no books with date integer value");
      err.statusCode = 404;
      throw err;
    }
    console.log(books)
    return books;
  } catch (error) {
    throw error;
  }
}

export async function getBooksExclude(genre) {
  try {
    const books = await dbName
      .collection("Books")
      .find({ genre: { $ne: genre } })
      .toArray();
    if (!books) {
      const err = new Error("There is no books found");
      err.statusCode = 404;
      throw err;
    }
    return books;
  } catch (error) {
    throw error;
  }
}

export async function deleteBooksBefore(year) {
  let parsedYear = parseInt(year);
  if (isNaN(parsedYear)) {
    const err = new Error("Please enter the year correctly");
    err.statusCode = 400;
    throw err;
  }
  parsedYear = new Date(Date.UTC(parsedYear, 0, 1, 0, 0, 0));
  console.log(parsedYear);
  try {
    const books = await dbName
      .collection("Books")
      .deleteMany({ date: { $lt: parsedYear } });
    if (books.deletedCount === 0) {
      const err = new Error("There is no books found");
      err.statusCode = 404;
      throw err;
    }
    return books;
  } catch (error) {
    throw error;
  }
}

export async function aggregateBooksAfter2000() {
  try {
    const books = await dbName
      .collection("Books")
      .aggregate([
        { $match: { date: { $gt: new Date(Date.UTC(2000, 0, 1, 0, 0, 0)) } } },
        { $sort: { date: -1 } },
      ])
      .toArray();

    return books;
  } catch (error) {
    throw error;
  }
}

export async function aggregateBooksFields() {
  try {
    const books = await dbName
      .collection("Books")
      .aggregate([
        { $match: { date: { $gt: new Date(Date.UTC(2000, 0, 1, 0, 0, 0)) } } },
        { $project: { _id: 0, title: 1, author: 1, date: 1 } }, // only show these fields
      ])
      .toArray();

    return books;
  } catch (error) {
    throw error;
  }
}

export async function aggregateUnwindGenres() {
  try {
    const books = await dbName
      .collection("Books")
      .aggregate([
        { $unwind: "$genre" },
        { $project: { _id: 0, title: 1, genre: "$genre" } },
      ])
      .toArray();

    return books;
  } catch (error) {
    throw error;
  }
}

export async function aggregateJoinBooksLogs() {
  try {
    const result = await dbName
      .collection("Logs")
      .aggregate([
        {
          $lookup: {
            from: "Books",
            localField: "bookTitle", 
            foreignField: "title",   
            as: "book_details",     
          },
        },
        {
          $project: {
            _id: 0,                  
            action: 1,              
            book_details: 1         
          }
        }
      ])
      .toArray();

    return result;
  } catch (error) {
    throw error;
  }
}