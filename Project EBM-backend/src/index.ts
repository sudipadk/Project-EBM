import dotenv from 'dotenv';
import { app } from './app.js';
import connectDB from './database/db.js';

dotenv.config({
    path: '../env',
})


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
