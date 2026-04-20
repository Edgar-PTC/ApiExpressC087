import e from "express";

import loginDriversController from "../controller/loginDriverController.js";

const router = e.Router();

router.route("/").post(loginDriversController.login);

export default router;