// require('dotenv').config({ path: './env' });

import dotenv from 'dotenv';
import connectDB from './database/db.js';
import { app } from './app.js';


// import express from 'express';
// const app= express();


dotenv.config({
    path: '../env',
})


connectDB()
    .then(() => {
        app.on("error", () => {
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





















/*
import express from 'express';
const app = express();

(async () => {
    try {
        await mongoose.connect(`${ process.env.MONGODB_URI } / ${ DB_NAME }`)
        app.on("error", () => {
            console.log("Error: ", error);
            throw error;
        })

        app.listen(process.env.PORT, () => {
            console.log(`App is listening on ${ process.env.PORT }`)
        })

    }
    catch (error) {
    console.log("Error: ", error)
    throw error;
}
}) ()

    */
