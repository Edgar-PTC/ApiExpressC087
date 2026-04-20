import bcrypts from "bcryptjs"
import driversModel from "../models/drivers.js"
import drivers from "../models/drivers.js";

const driversController = [];

driversController.getDrivers = async (req, res) => {
    try {
        const drivers = await driversModel.find();
        return res.status(200).json(drivers)
    } catch (error) {
        console.log("Error: " + error);
        return res.status(500).json({message: "Internal server error"});
    }
}

driversController.deleteDrivers = async (req, res) => {
    try {
        const deleteDrivers = await driversModel.findByIdAndDelete(req.params.id)
        if(!deleteDrivers){
            return res.status(400).json({message: "Driver not found"});
        }
        return res.status(200).json({message: "Driver deleted"})
    } catch (error) {
        console.log("Error: " + error);
        return res.status(500).json({message: "Internal server error"});
    }
}

driversController.updateDrivers = async (req, res) => {
    try {
        //Pedimos los datos
        let {name, lastname, licenseNumber, phone, email, password, isActive, isVerified, loginAttemps, timeOut} = req.body;

        //Validaciones basicas
        name = name?.trim();
        lastname = lastname?.trim();
        licenseNumber = licenseNumber?.trim();
        email = email?.trim();
        password = password?.trim();

        if(!name || !lastname || !email || !password || !licenseNumber){
            return res.status(400).json({message: "Todos los campos son requeridos"})
        }

        if(name.lenght < 3){
            return res.status(400).json({message: "name too short"})
        }

        if(lastname.lenght < 3){
            return res.status(400).json({message: "lastname too short"})
        }

        if(licenseNumber.lenght < 10){
            return res.status(400).json({message: "licenseNumber too short"})
        }

        //Validar el tamaño de la contraseña
        if(password.lenght < 5){
            return res.status(400).json({message: "The password must be at least 5 characters long."})
        }

        //encriptar contraseña
        const passwordHash = await bcrypts.hash(password, 10);

        //Actualizar el registro si existe
        const updateDriver = await drivers.findByIdAndUpdate(req.params.id, {name, lastname, licenseNumber, phone, email, password: passwordHash, isActive, isVerified, loginAttemps, timeOut}, {new: true})

        if(updateDriver){
            return res.status(404).json({message: "Driver not found"})
        }

        return res.status(200).json({message: "Driver modified"})
    } catch (error) {
        console.log("Error: " + error);
        return res.status(500).json({message: "Internal server error"});
    }
}

export default driversController;