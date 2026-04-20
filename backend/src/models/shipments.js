/*
    packageId
    routeId
    driverId
    vehicleId
    departureDate
    deliveryDate
    status
*/

import { mongoose, Schema, model } from "mongoose";
import Package from "./packages.js"
import Rout from "./routs.js"
import Driver from "./drivers.js"
import Vehicle from "./vehicles.js"

const SchemaShipment = new Schema({
    packageId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: Package
    },
    routeId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: Rout
    },
    driverId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: Driver
    },
    vehicleId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: Vehicle
    },
    departureDate: {
        type: Date
    },
    deliveryDate: {
        type: Date
    },
    status: {
        type: Boolean
    }
},{
    timestamp: true,
    new: false
})

export default model("Shipments", SchemaShipment);