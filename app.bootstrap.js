import express from "express";
import { serverPort } from "./Config/config.services.js";
import { globalErrorHandler } from "./Src/Middlewares/error.middleware.js";
import {books, authors, logs} from "./Src/Modules/index.js"
import "./Src/DB/collections/index.js"

export async function bootstrap() {
    const app=express();
    // File parsing
    app.use(express.json());
    // Routing
    app.use("/books",books);
    app.use("/collection/authors",authors);
    app.use("/logs",logs);
    // Middlewares
    app.use(globalErrorHandler);
    app.listen(serverPort,()=>{
        console.log(`Server Is Running On Port : ${serverPort} Successfully 🚀🚀`)
    })
}