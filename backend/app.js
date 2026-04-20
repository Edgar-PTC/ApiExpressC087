import cookieParser from "cookie-parser";
import e from "express";
import clients from "./src/routes/clients.js"
import drivers from "./src/routes/drivers.js"
import packages from "./src/routes/packages.js"
import routs from "./src/routes/routs.js"
import shipment from "./src/routes/shipment.js"
import vehicles from "./src/routes/vehicles.js"
import registerClient from "./src/routes/registerClient.js";
import registerDriver from "./src/routes/registerDriver.js";
import loginClient from "./src/routes/loginClient.js";
import loginDriver from "./src/routes/loginDriver.js";
import logOut from "./src/routes/logOut.js"

const app = e();

app.use(cookieParser());

app.use(e.json());

//Endpoints
app.use("/api/clients", clients);
app.use("/api/drivers", drivers);
app.use("/api/packages", packages);
app.use("/api/routs", routs);
app.use("/api/shipment", shipment);
app.use("/api/vehicles", vehicles);
app.use("/api/registerClient", registerClient);
app.use("/api/registerDriver", registerDriver);
app.use("/api/loginClient", loginClient);
app.use("/api/loginDriver", loginDriver);
app.use("/api/logOut", logOut);

export default app;