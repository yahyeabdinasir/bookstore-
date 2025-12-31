import { Router } from "express";
const router =Router();

import {get_all_Books
    ,get_single_Books,
    saving_single_books,
    updating_single_books,
   deleting_single_books

} from "../controllers/book.controllers.js"
router.get("/", get_all_Books);

router.get("/:id", get_single_Books );
router.post("/",saving_single_books, );
router.put("/:id", updating_single_books,);
router.delete("/:id",  deleting_single_books);

export default router;