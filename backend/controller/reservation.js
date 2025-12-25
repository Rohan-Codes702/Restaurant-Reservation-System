import ErrorHandler from "../error/error.js";
import { Reservation } from "../models/reservationSchema.js";

export const sendReservation = async (req, res, next) => {
    const { firstName, lastName, email, phone, time, date } = req.body;

    
    if (!firstName || !lastName || !email || !phone || !time || !date) {
        return next(new ErrorHandler("Please fill full reservation form", 400));
    }

    try {
        const reservation = await Reservation.create({ firstName, lastName, email, phone, time, date });

        res.status(201).json({
            success: true,
            message: "Reservation sent successfully",
            data: reservation
        });
    } catch (error) {
        if (error.name === "ValidationError") {
            const validationErrors = Object.values(error.errors).map(err => err.message);
            return next(new ErrorHandler(validationErrors.join(", "), 400));
        }
        next(error); 
    }
};

export const getReservations = async (req, res, next) => {
  try {
    const reservations = await Reservation.find();
    res.status(200).json({
      success: true,
      data: reservations
    });
  } catch (error) {
    next(new ErrorHandler(error.message || "Failed to fetch reservations", 500));
  }
};

