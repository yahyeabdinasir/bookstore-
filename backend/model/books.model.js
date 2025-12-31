import { request } from "express";
import mongoose from "mongoose";

const books_Schema = new mongoose.Schema({


    titile:{
        type:String,
        required:true
    },
    author:{
        type:String,
        required:true
    },
    language:{
        type:String,
        required:true
    },
    discription:{
        type:String,
        required:true

    },

    cover_URL:{
        type:String

    },
    price:{
        type:Number,
        required:true
    },
},
{ timestamps: true}

);


// model of book STORE
const books = mongoose.model("books", books_Schema);
export default books;


