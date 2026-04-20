import routsModel from "../models/routs.js";

const routsController = [];

routsController.getRouts = async(req, res) => {
    try {
        const routs = await routsModel.find();
        return res.status(200).json(routs)
    } catch (error) {
        console.log("Error: " + error);
        return res.status(500).json({message: "Internal server error"});
    }
}

routsController.insertRouts = async(req, res) => {
    try {
        //Pedimos los datos
        let { origin, destination, distance, estimatedTime } = req.body;

        //Validamos
        origin = origin?.trim();
        destination = destination?.trim();
        distance = distance?.trim();
        estimatedTime = estimatedTime?.trim();

        if(!origin || !destination || !distance || !estimatedTime){
            return res.status(400).json({message: "Todos los campos son requeridos"})
        }

        const insert = routsModel({origin, destination, distance, estimatedTime});
        await insert.save();

        return res.status(201).json({message: "Route saved"})
    } catch (error) {
        console.log("Error: " + error);
        return res.status(500).json({message: "Internal server error"});
    }
}

routsController.deleteRouts = async(req, res) => {
    try {
        const deleteRouts = await routsModel.findByIdAndDelete(req.params.id)
        if(!deleteRouts){
            return res.status(400).json({message: "Route not found"});
        }
        return res.status(200).json({message: "Route deleted"})
    } catch (error) {
        console.log("Error: " + error);
        return res.status(500).json({message: "Internal server error"});
    }
}

routsController.updateRouts = async(req, res) => {
    try {
        //Pedimos los datos
        let { origin, destination, distance, estimatedTime } = req.body;

        //Validamos
        origin = origin?.trim();
        destination = destination?.trim();
        distance = distance?.trim();
        estimatedTime = estimatedTime?.trim();

        if(!origin || !destination || !distance || !estimatedTime){
            return res.status(400).json({message: "Todos los campos son requeridos"})
        }

        const update = await findByIdAndUpdate(req.params.id, {origin, destination, distance, estimatedTime}, {new: true})

        return res.status(200).json({message: "Route updated"})
    } catch (error) {
        console.log("Error: " + error);
        return res.status(500).json({message: "Internal server error"});
    }
}

export default routsController;