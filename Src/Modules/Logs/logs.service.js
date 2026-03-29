import { dbName } from "../../DB/db.connection.js";
import { ObjectId } from "mongodb";
export async function createNewLog(action, time, bookTitle) {
  try {
    const result = await dbName
      .collection("Logs")
      .insertOne({ action, time,bookTitle});
    return result;
  } catch (error) {
    throw error;
  }
}
