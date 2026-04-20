import express from 'express';
import Register from '../controller/registerDriverController.js';

const router = express.Router();

router.route("/")
.post(Register.insertDriver)

router.route("/verifyCode")
.post(Register.verifyCode)

export default router;