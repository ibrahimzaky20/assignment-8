import { db } from "../../Config/config.services.js";
import { MongoClient } from "mongodb";

const { name, uri } = db;

const client = new MongoClient(uri);
export const dbName = client.db(name);

export async function checkDBconnection() {
  try {
    await client.connect();
    console.log("DB Connected Successfully 👌👌");
  } catch (error) {
    console.log("Failed To Connect To DB 😒😒");
    throw error;
  }
}
