import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { dbConnection } from "./database/dbConnection.js";
import { errorMiddleware } from "./error/error.js";
import ReservationRoute from "./routes/ReservationRoute.js";

dotenv.config({ path: "./config.env" });

const app = express();


app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  })
);


app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/v1/reservations", ReservationRoute);

dbConnection();

app.use(errorMiddleware);

export default app;
