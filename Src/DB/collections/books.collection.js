import { dbName } from "../db.connection.js";

export async function booksCollectionInit() {
  const booksBeforeCheck = await dbName
    .listCollections({ name: "Books" })
    .hasNext();
  if (!booksBeforeCheck) {
    await dbName.createCollection("Books", {
      validator: {
        $jsonSchema: {
          bsonType: "object",
          required: ["title", "author", "date", "content" ,"genre"],
          properties: {
            title: {
              bsonType: "string",
              minLength: 1,
              description:
                "The title minimum length must be at least 1 character",
            },
            author: {
              bsonType: "string",
              minLength: 4,
              description: "The author name must be more than 3 characters",
            },
            date: {
              bsonType: "date",
            },
            content: {
              bsonType: "array",
              items: {
                bsonType: "object",
                required: ["title", "text"],
                properties: {
                  title: { bsonType: "string", minLength: 4 },
                  text: { bsonType: "string", minLength: 10 },
                },
              },
            },
            genre:{
              bsonType:"array",
              items:{
                bsonType:"string",
                minLength:4
              }
            }
          },
        },
      },
      validationLevel: "moderate",
      validationAction: "error",
    });
  }

  const booksAfterCheck = await dbName
    .listCollections({ name: "Books" })
    .hasNext();
  return `Books Collection Created : ${booksAfterCheck}`;
}
