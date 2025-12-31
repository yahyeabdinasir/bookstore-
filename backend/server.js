

import express, { json } from "express";
import booksRouter from "./Routers/book.Routers.js"
import { connectionDb } from "./config/db.js";

import cors from "cors"
const app=express();

app.use(cors());
app.use(json())
app.use("/api/books", booksRouter)
const PORT=3000;


connectionDb().then(() => {
    app.listen(PORT, () => {
        console.log(`Server is listening on port ${PORT}`);
    });
});

