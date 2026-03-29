import { dbName } from "../db.connection.js";

export async function authorCollectionInit(authorName, authorNationality) {
  const exists = await dbName.listCollections({ name: "Authors" }).hasNext();
  let result;

  if (!exists) {
    await dbName.command({
      collMod: "Authors",
      validator: {
        $jsonSchema: {
          bsonType: "object",
          required: ["name", "nationality"],
          properties: {
            name: { bsonType: "string", minLength: 4 },
            nationality: { bsonType: "string", minLength: 3 },
          },
        },
      },
      validationLevel: "strict",
      validationAction: "error",
    });
    await dbName
      .collection("Authors")
      .createIndex({ name: 1 }, { unique: true });
  }
  result = await dbName.collection("Authors").insertOne({
    name: authorName,
    nationality: authorNationality,
  });
  return result;
}
