import mongoose from "mongoose";
export const connectionDb = async () => {
    try {
      await mongoose.connect("mongodb://127.0.0.1:27017/books");
       console.log("✅MongoDB connected successfully");
    } catch (error) {
        console.log(`❎MongoDB connection error: ${error}`);
        process.exit(1);
    }
};

