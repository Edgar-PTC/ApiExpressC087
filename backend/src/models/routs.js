/*
    origin
    destination
    distance
    estimatedTime
*/

import { mongoose, Schema, model } from "mongoose";

const SchemaRouts = new Schema({
    origin: {
        type: String
    },
    destination: {
        type: String
    },
    distance: {
        type: String
    },
    estimatedTime: {
        type: String
    }
},{
    timestamp: true,
    new: false
})

export default model("Routs", SchemaRouts);