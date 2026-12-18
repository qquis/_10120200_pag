import { Router } from "express";
import { clsTools } from "../../../model/modelbase";
import serviceForcaVendaRoteiro from './service';


const serviceForcaVendaRoteiroRouter = Router();

serviceForcaVendaRoteiroRouter.post("/roteiroRedShiftImport", async (req, res) => {
    let result : any = clsTools.responseDefault.get(200, "Dados atualizados com sucesso", {})
    try {
        let ProcessamentoRealizado = await serviceForcaVendaRoteiro.roteiroRedShiftImport.start(req.query);

        if (!ProcessamentoRealizado) {
            result = clsTools.responseDefault.get(500, "Falha ao atualizar dados", {});
        }

        
    } catch (e: any) {
        result = clsTools.responseDefault.get(400, "Falha ao atualizar dados", {});
    }
    finally {
        res.status(result.status).json(result);
    }
});

export default serviceForcaVendaRoteiroRouter;
