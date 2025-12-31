import testModel from "../models/model.tes.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import dotenv from "dotenv";


dotenv.config();





export const posting_testing=async(req,res)=>{
    const {email,password,username} =req.body;
  
       

try {
const userexists =  await testModel.findOne({email});

if(userexists){
    res.status(403).json({message:"user already exits"});
}


  const UserTest ={
    username,
    email,
    password
  }
  const TestSaving = new  testModel(UserTest);
  await TestSaving.save().then(()=>{
   
    res.status(201).json({message:"User registered successfully"})

  }).catch((e)=>{
   res.status(403).json({error:`bad request ${e}`});
  })
  

  
} catch (error) {
        console.error(`there's error at${error}`);
        
    }
  
}





export const testin_logIn_jwt=async(req,res)=>{
    const {email,password} =req.body;
    try {

      const existingUser = await  testModel.findOne({email}).select("+password");
  if(!existingUser){
    res.status(400).json({message:"user not found "})
  }



  const comparePasword = await bcrypt.compare(password,existingUser.password);

  if(!comparePasword){
    return res.status(400).json({error:"Invalid credentials"});
  }


  const payload = {
    
    id:existingUser._id,
    username:existingUser.username,
    email:existingUser.email
  }

  const token = jwt.sign(payload,process.env.JWT_SECRET,{expiresIn:"7d"});
res.json({token});
console.log(token);




  
} catch (error) {
        console.error(`there's error at${error}`);
        
    }
  
  }

   export const greeting = async(req,res)=>{
    res.json({message:"this is the dashboard  route"})

}

