import express from 'express'
import  dotenv  from 'dotenv';
import cors from 'cors';
import  cookieParser  from 'cookie-parser';

dotenv.config();
const app = express();


app.use(cors({
    origin: process.env.CORS_ORIGIN,
    credentials: true,
}));



app.use(express.json({ limit: '16kb' }))
app.use(express.urlencoded({ extended: true, limit: '16kb' }));
app.use(express.static('public'));
app.use(cookieParser());


// console.log("ACCESS_TOKEN_EXPIRY =", process.env.ACCESS_TOKEN_EXPIRY);
// console.log("REFRESH_TOKEN_EXPIRY =", process.env.REFRESH_TOKEN_EXPIRY);


//Routes importing
import userRouter from './routes/user.routes.js';
import eventRouter from './routes/event.routes.js';
import companyRouter from './routes/company.routes.js';

import event from './models/event.models.js'

// routes using
app.use("/api/v1/users",userRouter);
app.use("/api/v1/events",eventRouter);
app.use("/api/v1/companies",companyRouter);

app.get("/event",async (req, res) => {
  try {
    const response = await event.find();
    return res.status(200).json({data: response});


  } catch (error) {
    console.error("Error in searchEvents:", error);
    throw new ApiError(500, "Error searching events");
    // return res.status(500)
  }
});

export { app };