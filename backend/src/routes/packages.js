import express from 'express';
import packageController from '../controller/packagesController.js';

const router = express.Router();

router.route("/")
.get(packageController.getPackages)
.post(packageController.insertPackages);

router.route("/:id")
.delete(packageController.deletePackages)
.put(packageController.updatePackages);

export default router;