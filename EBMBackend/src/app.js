import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import path from 'path';
import { fileURLToPath } from 'url';
import axios from 'axios'; // Import axios for making HTTP requests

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


// Routes importing
import userRouter from './routes/user.routes.js';
import eventRouter from './routes/event.routes.js';
import companyRouter from './routes/company.routes.js';
import adminRouter from "./routes/admin.routes.js";
import event from './models/event.models.js'
import bookingRoutes from "./routes/booking.routes.js";
// import paymentRoutes from "./routes/payment.routes.js";


// routes using
app.use("/api/v1/users", userRouter);
app.use("/api/v1/events", eventRouter);
app.use("/api/v1/companies", companyRouter);
app.use("/api/v1/admin", adminRouter);
app.use("/api/v1/registrations", bookingRoutes);

// app.use("/api/v1/payment", paymentRoutes);

// NEW ROUTE: A proxy for reverse geocoding
// The frontend will now call this endpoint instead of the Nominatim API directly
app.get("/api/v1/geocode/reverse", async (req, res) => {
    try {
        const { lat, lon } = req.query;

        if (!lat || !lon) {
            return res.status(400).json({ error: 'Missing latitude or longitude parameters' });
        }

        const nominatimUrl = `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}`;

        // Make the request to Nominatim from your backend, bypassing CORS and adding a User-Agent
        const response = await axios.get(nominatimUrl, {
            headers: {
                // IMPORTANT: A User-Agent header is required by Nominatim's usage policy.
                'User-Agent': 'EventPlannerApp/1.0 (adsudip01@gmail.com)',
            },
        });

        // Send the response from Nominatim back to the frontend
        res.status(200).json(response.data);
    } catch (error) {
        console.error("Error in reverse geocoding proxy:", error.message);
        res.status(500).json({ error: 'Failed to retrieve location data from proxy' });
    }
});


app.get("/event", async (req, res) => {
    try {
        const response = await event.find();
        return res.status(200).json({ data: response });
    } catch (error) {
        console.error("Error in searchEvents:", error);
        // This is a cleaner way to handle API errors in Express
        res.status(500).json({ error: "Error searching events" });
    }
});



export { app };
