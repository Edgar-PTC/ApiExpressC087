import express from 'express';
import driversController from '../controller/driversController.js';

const router = express.Router();

router.route("/")
.get(driversController.getDrivers);

router.route("/:id")
.delete(driversController.deleteDrivers)
.put(driversController.updateDrivers);

export default router;