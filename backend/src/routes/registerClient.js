import express from 'express';
import Register from '../controller/registerClientsController.js';

const router = express.Router();

router.route("/")
.post(Register.insertClient)

router.route("/verifyCode")
.post(Register.verifyCode)

export default router;