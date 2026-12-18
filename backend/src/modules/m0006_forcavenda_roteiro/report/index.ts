


import { Router } from "express";

import reportForcaVendaRoteiro from './report';

const reportForcaVendaRoteiroRouter = Router();

reportForcaVendaRoteiroRouter.get('/list', async (req, res) => {
    const result = await reportForcaVendaRoteiro.list.get(req.query);
    res.json(result);
});

reportForcaVendaRoteiroRouter.get('/item', async (req, res) => {
    const result = await reportForcaVendaRoteiro.item.get(req.query);
    res.json(result);
});

export default reportForcaVendaRoteiroRouter;