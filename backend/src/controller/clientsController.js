import bcrypts from "bcryptjs"
import clientsModel from "../models/clients.js"

const clientsController = []

clientsController.getClients = async (req, res) => {
    try {
        const clients = await clientsModel.find();
        return res.status(200).json(clients)
    } catch (error) {
        console.log("Error: " + error);
        return res.status(500).json({message: "Internal server error"});
    }
}

clientsController.deleteClients = async (req, res) => {
    try {
        const deleteClients = await clientsModel.findByIdAndDelete(req.params.id)
        if(!deleteClients){
            return res.status(400).json({message: "Client not found"});
        }
        return res.status(200).json({message: "Client deleted"})
    } catch (error) {
        console.log("Error: " + error);
        return res.status(500).json({message: "Internal server error"});
    }
}

clientsController.updateClient = async (req, res) => {
    try {
        //Pedimos los datos
        let { name, lastname, email, password, phone, address, isVerified, loginAttemps, timeOut } = req.body;

        //Validaciones basicas
        name = name?.trim();
        lastname = lastname?.trim();
        email = email?.trim();
        password = password?.trim();
        address = address?.trim();

        if(!name || !lastname || !email || !password || !address){
            return res.status(400).json({message: "Todos los campos son requeridos"})
        }

        if(name.lenght < 3){
            return res.status(400).json({message: "name too short"})
        }

        if(lastname.lenght < 3){
            return res.status(400).json({message: "lastname too short"})
        }

        //Validar el tamaño de la contraseña
        if(password.lenght < 5){
            return res.status(400).json({message: "The password must be at least 5 characters long."})
        }

        //encriptar contraseña
        const passwordHash = await bcrypts.hash(password, 10);

        //Registrar el cliente
        const updateClient = await clients.findByIdAndUpdate(req.params.id, {name, lastname, email, password: passwordHash, phone, address, isVerified, loginAttemps, timeOut}, {new: true})

        if(!updateClient){
            return res.status(404).json({message: "Client not found"})
        }

        return res.status(200).json({message: "Client modified"})
    } catch (error) {
        console.log("Error: " + error);
        return res.status(500).json({message: "Internal server error"});
    }
}

export default clientsController;