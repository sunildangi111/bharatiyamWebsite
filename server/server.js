import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import eventRoutes from "./routes/eventRoutes.js";
import userRoutes from "./routes/userRoute.js";

dotenv.config();
const app = express();
app.use(express.json());


const corsOptions = {
    origin: process.env.FRONTEND_URL || "http://localhost:5173", // Allow frontend origin
    credentials: true,
};

app.use(cors(corsOptions));

// Routes

app.use("/api/users", userRoutes);
app.use("/api/events", eventRoutes);



const listening = () => {
    try {
        connectDB();
        const PORT = process.env.PORT || 8000;
        app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
    } catch (error) {
        console.log(error);
    }
}


listening(); // listening to the server and database


