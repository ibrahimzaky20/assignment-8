import { checkDBconnection } from "../db.connection.js";
import { logsCollectionInit } from "./logs.collection.js";

await checkDBconnection();
await logsCollectionInit();


