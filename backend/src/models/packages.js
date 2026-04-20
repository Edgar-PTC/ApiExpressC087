/*
    trackingNumber
    weight
    dimensions
    descriptions
    senderId
    receiverId
    status
*/

import { mongoose, Schema, model } from "mongoose"
import Sender from "./drivers.js"
import Receiver from "./clients.js"

const SchemaPackages = new Schema({
    trackingNumber: {
        type: String
    },
    weight: {
        type: String
    },
    dimensions: {
        type: String
    },
    descriptions: {
        type: String
    },
    senderId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: Sender
    },
    receiverId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: Receiver
    },
    status: {
        type: Boolean
    }
},{
    timestamp: true,
    new: false
})

export default model("Packages", SchemaPackages)