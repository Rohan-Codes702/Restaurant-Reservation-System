import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import {dbConnection}from './database/dbConnection.js';
import { errorMiddleware } from './error/error.js';
import ReservationRoute from './routes/ReservationRoute.js';
dotenv.config({ path: './config.env' });

const app = express();
app.use(express.json());
app.use('/api/v1/reservations', ReservationRoute);
app.use(cors({
    origin: 'http://localhost:5173', 
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    credentials: true
}));


dbConnection();
app.use(errorMiddleware);
export default app;
