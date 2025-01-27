import dotenv from 'dotenv';

import connectDB from './database/db';
import { app } from './app'; 

dotenv.config();


connectDB()
    .then((result) => {
        app.on("error", (error) => {
            console.log("Error: ", error);
            throw error;
        })
        app.listen(process.env.PORT || 8000, () => {
            console.log('App is listening on port:', process.env.PORT || 8000);
        })
    })
    .catch((error) => {
        console.error("MongoDB connection Failed!!: ", error);
    });
