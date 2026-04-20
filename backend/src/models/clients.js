/*
    name
    lastname
    email
    password
    phone
    address
    isVerified
    loginAttemps
    timeOut
*/

import { mongoose, Schema, model } from "mongoose";

const clientSchema = new Schema({
    name: {
        type: String
    },
    lastname: {
        type: String
    },
    email: {
        type: String
    },
    password: {
        type: String
    },
    phone: {
        type: Number
    },
    address: {
        type: String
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
},{
    timestamps: true,
    new: false
});

export default model("Clients", clientSchema);