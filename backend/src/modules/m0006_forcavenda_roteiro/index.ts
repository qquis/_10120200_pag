import { Router } from "express";
import modelForcaVendaRoteiroRouter from "./model";
import reportForcaVendaRoteiroRouter from "./report";
import serviceForcaVendaRoteiroRouter from "./service";

const m0006_forcaVendaRoteiroRouter = Router();

m0006_forcaVendaRoteiroRouter.use("/model", modelForcaVendaRoteiroRouter);
m0006_forcaVendaRoteiroRouter.use("/report", reportForcaVendaRoteiroRouter);
m0006_forcaVendaRoteiroRouter.use("/service", serviceForcaVendaRoteiroRouter);

export default m0006_forcaVendaRoteiroRouter;