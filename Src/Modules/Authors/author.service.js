import { authorCollectionInit } from "../../DB/collections/author.collection.js";

export async function createAuthorCollectionImplicit(name, nationality) {
  try {
    const result = await authorCollectionInit(name, nationality);

    if (!result) {
      return { acknowledged: false, insertedId: null, message: "Collection already exists, no author inserted." };
    }
    return {
      acknowledged: result.acknowledged,
      insertedId: result.insertedId,
      message: "Author inserted successfully."
    };
  } catch (error) {
    throw error;
  }
}
