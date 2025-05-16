import dotenv from 'dotenv';

import mongoose from 'mongoose';
// import { DB_NAME } from '../constant.js';

dotenv.config();

const connectDB = async () => {
    try {
        const connectionInstance = await mongoose.connect(`${process.env.MONGODB_URI}`)
        console.log(`MongoDB Connected:!!DB_Host:${connectionInstance.connection.host}`)
    }
    catch (error) {
        console.log("MongoDB Connection Error: ", error);
        process.exit(1);
    }
}

export default connectDB;