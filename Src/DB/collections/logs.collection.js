import { dbName } from "../db.connection.js";

export async function logsCollectionInit() {
  const exist = await dbName.listCollections({ name: "Logs" }).hasNext();
  if (!exist) {
    await dbName.createCollection("Logs", {
      validator: {
        $jsonSchema: {
          bsonType: "object",
          required: ["action", "time", "bookTitle"],
          properties: {
            action: {
              bsonType: "string",
              enum: ["available", "sold", "borrowed", "returned"],
            },
            time: {
              bsonType: "string",
            },
            bookTitle: {
              bsonType: "string",
            },
          },
        },
      },
      validationAction: "error",
      validationLevel: "moderate",
      capped: true,
      size: 1024 * 1024,
      max: 10,
    });
  }

  const existAfter = await dbName.listCollections({ name: "Logs" }).hasNext();
  return `Logs Collection created : ${existAfter}`;
}
