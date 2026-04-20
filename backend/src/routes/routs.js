import express from 'express';
import routsController from '../controller/routsController.js';

const router = express.Router();

router.route("/")
.get(routsController.getRouts)
.post(routsController.insertRouts);

router.route("/:id")
.delete(routsController.deleteRouts)
.put(routsController.updateRouts);

export default router;