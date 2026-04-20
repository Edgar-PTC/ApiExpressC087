import express from 'express';
import vehiclesController from '../controller/vehiclesController.js';

const router = express.Router();

router.route("/")
.get(vehiclesController.getVehicles)
.post(vehiclesController.insertVehicles);

router.route("/:id")
.delete(vehiclesController.deleteVehicles)
.put(vehiclesController.updateVehicles);

export default router;