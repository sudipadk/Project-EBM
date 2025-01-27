import dotenv  from "dotenv";

import mongoose from "mongoose";
import { DB_NAME } from "../constants";
// import

dotenv.config();

const connectDB = async () => {
    try{
        const connectionInstance= await mongoose.connect(`${process.env.MONGODB_URI}/${DB_NAME}`);

    }catch(error){
        console.log("Error: ", error);
        process.exit(1);
    }
};

export default connectDB;