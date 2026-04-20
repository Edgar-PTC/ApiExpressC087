import driversModel from "../models/drivers.js"
import vehiclesModel from "../models/vehicles.js"

const vehiclesController = [];

vehiclesController.getVehicles = async(req, res) => {
    try {
        const vehicles = await vehiclesModel.find();
        return res.status(200).json(vehicles)
    } catch (error) {
        console.log("Error: " + error);
        return res.status(500).json({message: "Internal server error"});
    }
}

vehiclesController.insertVehicles = async(req, res) => {
    try {
        let { plate, model, capacity, status, driverId } = req.body

        //Validamos
        plate = plate?.trim();
        model = model?.trim();
        driverId = descriptions?.trim();

        if(!plate || !model || !driverId){
             return res.status(400).json({message: "Todos los campos son requeridos"})
        }

        //Validar la existencia del id
        const existDriver = await driversModel.findOne({DriverId});
        if(!existDriver){
            return res.status(400).json({message: "Driver not found"})
        }

        //Validar capacidad
        if(capacity < 2){
            return res.status(400).json({message: "Capacity can be less than 2"})
        }

        const insert = vehiclesModel({ plate, model, capacity, status: status || true, driverId })
        await insert.save();

        return res.status(201).json({message: "Vehicle saved"})
    } catch (error) {
        console.log("Error: " + error);
        return res.status(500).json({message: "Internal server error"});
    }
}

vehiclesController.deleteVehicles = async(req, res) => {
    try {
        const deleteVehicles = await vehiclesModel.findByIdAndDelete(req.params.id)
        if(!deleteVehicles){
            return res.status(400).json({message: "Vehicle not found"});
        }
        return res.status(200).json({message: "Vehicle deleted"})
    } catch (error) {
        console.log("Error: " + error);
        return res.status(500).json({message: "Internal server error"});
    }
}

vehiclesController.updateVehicles = async(req, res) => {
    try {
        let { plate, model, capacity, status, driverId } = req.body

        //Validamos
        plate = plate?.trim();
        model = model?.trim();
        driverId = descriptions?.trim();

        if(!plate || !model || !driverId){
             return res.status(400).json({message: "Todos los campos son requeridos"})
        }

        //Validar la existencia del id
        const existDriver = await driversModel.findOne({DriverId});
        if(!existDriver){
            return res.status(400).json({message: "Driver not found"})
        }

        //Validar capacidad
        if(capacity < 2){
            return res.status(400).json({message: "Capacity can be less than 2"})
        }

        const update = await vehiclesModel.findByIdAndUpdate(req.params.id, { plate, model, capacity, status, driverId }, {new: true})

        return res.status(201).json({message: "Vehicle updated"})
    } catch (error) {
        console.log("Error: " + error);
        return res.status(500).json({message: "Internal server error"});
    }
}

export default vehiclesController;