import mongoose from "mongoose";
import dotenv from 'dotenv'

dotenv.config();

const dbConnect = async ()=>{
    try{
       const uri = process.env.MONGODB_URI;
       if (!uri) {
           throw new Error("MONGODB_URI env var is not set");
       }
       await mongoose.connect(uri);
       console.log("Database connected successfully"); 
    }
    catch(err){
        console.log("Error connecting to database:", err);
        process.exit(1);
    }
}

export default dbConnect;