import express from 'express';
import shipmentController from '../controller/shipmentController.js';

const router = express.Router();

router.route("/")
.get(shipmentController.getShipment)
.post(shipmentController.insertShipment);

router.route("/:id")
.delete(shipmentController.deleteShipment)
.put(shipmentController.updateShipment);

export default router;