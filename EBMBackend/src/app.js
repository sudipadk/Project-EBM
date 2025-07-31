import express from 'express'
import  dotenv  from 'dotenv';
import cors from 'cors';
import  cookieParser  from 'cookie-parser';
import path from 'path';
import { fileURLToPath } from 'url';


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

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);




//Routes importing
import userRouter from './routes/user.routes.js';
import eventRouter from './routes/event.routes.js';
import companyRouter from './routes/company.routes.js';
import adminRouter from "./routes/admin.routes.js";
import event from './models/event.models.js'
import bookingRoutes from "./routes/booking.routes.js";
// import paymentRoutes from "./routes/payment.routes.js";


// routes using
app.use("/api/v1/users",userRouter);
app.use("/api/v1/events",eventRouter);
app.use("/api/v1/companies",companyRouter);
app.use("/api/v1/admin", adminRouter);
app.use("/api/v1/registrations", bookingRoutes);

// app.use("/api/v1/payment", paymentRoutes);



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