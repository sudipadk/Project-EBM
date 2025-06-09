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


//Routes importing
import userRouter from './routes/user.routes.js';
import eventRouter from './routes/event.routes.js';

// routes using
app.use("/api/v1/users",userRouter);
app.use("/api/v1/events",eventRouter);

export { app };