import packageModel from "../models/packages.js"
import routsModel from "../models/routs.js"
import driversModel from "../models/drivers.js"
import vehiclesModel from "../models/vehicles.js"
import shipmentsModel from "../models/shipments.js"

const shipmentController = [];

shipmentController.getShipment = async(req, res) => {
    try {
        const shipments = await shipmentsModel.find();
        return res.status(200).json(shipments)
    } catch (error) {
        console.log("Error: " + error);
        return res.status(500).json({message: "Internal server error"});
    }
}

shipmentController.insertShipment = async(req, res) => {
    try {
        //Pedimos los datos
        let { packageId, routeId, driverId, vehicleId, departureDate, deliveryDate, status} = req.body;

        //Validamos
        packageId = packageId?.trim();
        routeId = routeId?.trim();
        driverId = driverId?.trim();
        vehicleId = vehicleId?.trim();

        if(!packageId || !routeId || !driverId || !vehicleId){
            return res.status(400).json({message: "Todos los campos son requeridos"})
        }

        //Validar la existencia de los Ids
        const existPackage = await packageModel.findOne({packageId});
        if(!existPackage){
            return res.status(400).json({message: "Package not found"})
        }

        const existRouts = await routsModel.findOne({routeId});
        if(!existRouts){
            return res.status(400).json({message: "Route not found"})
        }

        const existDriver = await driversModel.findOne({driverId});
        if(!existDriver){
            return res.status(400).json({message: "Driver not found"})
        }

        const existVehicle = await vehiclesModel.findOne({vehicleId});
        if(!existVehicle){
            return res.status(400).json({message: "Vehicle not found"})
        }

        //Validar las fechas
        if(departureDate > deliveryDate){
            return res.status(400).json({message: "Non-logical dates"})
        }

        const insert = shipmentsModel({packageId, routeId, driverId, vehicleId, departureDate, deliveryDate, status: status || true})
        await insert.save();

        return res.status(201).json({message: "Shipment saved"})
    } catch (error) {
        console.log("Error: " + error);
        return res.status(500).json({message: "Internal server error"});
    }
}

shipmentController.deleteShipment = async(req, res) => {
    try {
        const deleteShipments = await shipmentsModel.findByIdAndDelete(req.params.id)
        if(!deleteShipments){
            return res.status(400).json({message: "Shipment not found"});
        }
        return res.status(200).json({message: "Shipment deleted"})
    } catch (error) {
        console.log("Error: " + error);
        return res.status(500).json({message: "Internal server error"});
    }
}

shipmentController.updateShipment = async(req, res) => {
    try {
        //Pedimos los datos
        let { packageId, routeId, driverId, vehicleId, departureDate, deliveryDate, status} = req.body;

        //Validamos
        packageId = packageId?.trim();
        routeId = routeId?.trim();
        driverId = driverId?.trim();
        vehicleId = vehicleId?.trim();

        if(!packageId || !routeId || !driverId || !vehicleId){
            return res.status(400).json({message: "Todos los campos son requeridos"})
        }

        //Validar la existencia de los Ids
        const existPackage = await packageModel.findOne({packageId});
        if(!existPackage){
            return res.status(400).json({message: "Package not found"})
        }

        const existRouts = await routsModel.findOne({routeId});
        if(!existRouts){
            return res.status(400).json({message: "Route not found"})
        }

        const existDriver = await driversModel.findOne({driverId});
        if(!existDriver){
            return res.status(400).json({message: "Driver not found"})
        }

        const existVehicle = await vehiclesModel.findOne({vehicleId});
        if(!existVehicle){
            return res.status(400).json({message: "Vehicle not found"})
        }

        //Validar las fechas
        if(departureDate > deliveryDate){
            return res.status(400).json({message: "Non-logical dates"})
        }

        const update = await shipmentsModel.findByIdAndUpdate(req.params.id, {packageId, routeId, driverId, vehicleId, departureDate, deliveryDate, status}, {new: true})

        return res.status(200).json({message: "Shipment updated"})
    } catch (error) {
        console.log("Error: " + error);
        return res.status(500).json({message: "Internal server error"});
    }
}

export default shipmentController;