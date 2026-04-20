/*
    plate
    model
    capacity
    status
    driverId
*/

import { mongoose, Schema, model } from "mongoose";
import Drivers from "./drivers.js"

const SchemaVehicles = new Schema({
    plate: {
        type: String
    },
    model: {
        type: String
    },
    capacity: {
        type: Number
    },
    status: {
        type: Boolean
    },
    driverId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: Drivers
    }
},{
    timestamp: true,
    new: false
})

export default model("Vehicles", SchemaVehicles)