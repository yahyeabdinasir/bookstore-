import express from "express";
import dbConnection from "./config/config.db.js";
import {  posting_testing, testin_logIn_jwt } from "./controllers/register.conteoller.js";
import { verifyToken } from "./middleware/auth.js";

const app=express();
const port = 3000;
app.use(express.json());
app.use("/signup",posting_testing)
app.use("/login",testin_logIn_jwt)

app.use("/profile",verifyToken ,(req,res)=>{
    res.json({message:"this is the protected route",user:req.body})

})

dbConnection().then(()=>
    app.listen(port,()=>{
    console.log(`server is runing on  port ${port} `);
    
}))




