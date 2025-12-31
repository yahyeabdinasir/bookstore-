import dotenv from "dotenv";
import jwt from "jsonwebtoken";
dotenv.config();


export const verifyToken = (req, res, next) => {

    const aouthHeader = req.headers["authorization"];
    const token = aouthHeader && aouthHeader.split(" ")[1];

    if(!token){
        return res.status(401).json({message:"please provide valid token  "});
    }


    try {

        const decoded = jwt.verify(token,process.env.JWT_SECRET)
        req.user=decoded;
        next();
    } catch (error) {
        res.status(403).json({message:" this is forbiden "})
        
    }

 }