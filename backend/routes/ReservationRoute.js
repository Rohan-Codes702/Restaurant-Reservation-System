import express from 'express';
import {sendReservation} from '../controller/reservation.js'
import {getReservations} from '../controller/reservation.js'
const router = express.Router();
router.post("/send",sendReservation);
router.get("/",getReservations);
export default router;