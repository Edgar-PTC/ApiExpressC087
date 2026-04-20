import clientsModel from "../models/clients.js"
import driversModel from "../models/drivers.js"
import packagesModel from "../models/packages.js"

const packageController = [];

packageController.getPackages = async (req, res) => {
    try {
        const packages = await packagesModel.find();
        return res.status(200).json(packages)
    } catch (error) {
        console.log("Error: " + error);
        return res.status(500).json({message: "Internal server error"});
    }
}

packageController.insertPackages = async (req, res) => {
    try {
        //Agarramos los datos
        let { trackingNumber, weight, dimensions, descriptions, senderId, receiverId, status } = req.body;
        
        //Validaciones
        trackingNumber = trackingNumber?.trim();
        weight = weight?.trim();
        dimensions = dimensions?.trim();
        descriptions = descriptions?.trim();

        if(!trackingNumber || !weight || !dimensions || !descriptions){
            return res.status(400).json({message: "Todos los campos son requeridos"})
        }

        //Comprobar los ids
        const existClient = clientsModel.findOne({receiverId});
        const existDriver = driversModel.findOne({senderId});

        if(!existClient){
            return res.status(400).json({message: "Receiver not found"})
        }

        if(!existDriver){
            return res.status(400).json({message: "Sender not found"})
        }

        const insert = packagesModel({ trackingNumber, weight, dimensions, descriptions, senderId, receiverId, status: status || true })
        await insert.save();

        return res.status(201).json({message: "Package saved"})
    } catch (error) {
        console.log("Error: " + error);
        return res.status(500).json({message: "Internal server error"});
    }
}

packageController.deletePackages = async (req, res) => {
    try {
        const deletePackages = await packagesModel.findByIdAndDelete(req.params.id)
        if(!deletePackages){
            return res.status(400).json({message: "Package not found"});
        }
        return res.status(200).json({message: "Package deleted"})
    } catch (error) {
        console.log("Error: " + error);
        return res.status(500).json({message: "Internal server error"});
    }
}

packageController.updatePackages = async(req, res) => {
    try {
        //Agarramos los datos
        let { trackingNumber, weight, dimensions, descriptions, senderId, receiverId, status } = req.body;
        
        //Validaciones
        trackingNumber = trackingNumber?.trim();
        weight = weight?.trim();
        dimensions = dimensions?.trim();
        descriptions = descriptions?.trim();
        senderId = senderId?.trim();
        receiverId = receiverId?.trim();

        if(!trackingNumber || !weight || !dimensions || !descriptions || !senderId || !receiverId){
            return res.status(400).json({message: "Todos los campos son requeridos"})
        }

        //Comprobar los ids
        const existClient = await clientsModel.findOne({receiverId});
        const existDriver = await driversModel.findOne({senderId});

        if(!existClient){
            return res.status(400).json({message: "Receiver not found"})
        }

        if(!existDriver){
            return res.status(400).json({message: "Sender not found"})
        }

        const update = await packagesModel.findByIdAndUpdate(req.params.id, {trackingNumber, weight, dimensions, descriptions, senderId, receiverId, status}, {new: true})

        return res.status(200).json({message: "Package updated"})
    } catch (error) {
        console.log("Error: " + error);
        return res.status(500).json({message: "Internal server error"});
    }
}

export default packageController;