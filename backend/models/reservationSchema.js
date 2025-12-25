import mongoose from "mongoose";
import validator from "validator";


const reservationSchema=new mongoose.Schema({
    firstName:{
    type:String,
    required:true,
    minLength:[3,"First Name must be at least 3 characters long"],
    maxLength:[30,"First Name cannot exceed 30 characters"]
    },
    lastName:{
    type:String,
    required:true,
    minLength:[3,"Last Name must be at least 3 characters long"],
    maxLength:[30,"Last Name cannot exceed 30 characters"]
    },
    email:{
        type:String,
        required:true,
        validate:[validator.isEmail,"Please enter a valid email address"]
    },
    phone:{
        type:String,
        required:true,
    },
    time:{
        type:String
,
        required:true,
    },
    date:{      
        type:String,
        required:true,
    },
})

export const Reservation=mongoose.model("user",reservationSchema);