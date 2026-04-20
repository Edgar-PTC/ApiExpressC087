/*
    name
    lastname
    licenseNumber
    phone
    email
    password
    isActive
    isVerified
    loginAttemps
    timeOut
*/

import { mongoose, Schema, model } from "mongoose";

const DriversSchema = new Schema({
    name: {
        type: String
    },
    lastname: {
        type: String
    },
    licenseNumber: {
        type: String
    },
    phone: {
        type: Number
    },
    email: {
        type: String
    },
    password: {
        type: String
    },
    isActive: {
        type: Boolean
    },
    isVerified: {
        type: Boolean
    },
    loginAttemps: {
        type: Number
    },
    timeOut: {
        type: Date
    }
}, {
    timestamp: true,
    new: false
})

export default model("Drivers", DriversSchema);