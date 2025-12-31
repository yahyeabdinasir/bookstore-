import mongoose from "mongoose";


const dbConnection = async()=>{
    try{
        await mongoose.connect("mongodb://127.0.0.1:27017/testing");
    }
   
    catch(error){
        console.error(`something went wrong at ${error}`);
        process.exit(1);

    }

}

export default dbConnection;