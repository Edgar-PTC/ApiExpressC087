import express from 'express';
import clientsController from '../controller/clientsController.js';

const router = express.Router();

router.route("/")
.get(clientsController.getClients)

router.route("/:id")
.delete(clientsController.deleteClients)
.put(clientsController.updateClient);

export default router;