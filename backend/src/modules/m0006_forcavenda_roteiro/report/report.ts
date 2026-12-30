import { clsBase, clsTools } from "../../../model/modelbase";
import modelForcaVendaRoteiro_Report from "../model/model.forcavendaRoteiro.Report";
/*  CONSTANTES _________________________________________________________________________________*/
    const SISTEMA_NUCLEO_PRC_CD = 0
    const FLG_DEBUG_CONSOLE_LOG : boolean = false
    const FLG_MODULO : string = "M0006 _ Força Venda Roteiro | REPORTS"
    const FLG_DEBUG_FILE_CONSOLE_LOG : string = ``

/*  ____________________________________________________________________________________________*/    

export default class reportForcaVendaRoteiro {
    static async list(filter: any)  {
        let model = new modelForcaVendaRoteiro_Report({ __BasePag: this.__BasePag });
        return await model.list(filter);
    }

    static async item(filter: any) : Promise<any[]> {
        let model = new modelForcaVendaRoteiro_Report({ __BasePag: this.__BasePag });
        return await model.item(filter);
    }

    static async __BasePag(sql: string) : Promise<any[]> {
        let result : any[] = []
        try { 
            let myBase = new clsBase();
            let resultData = await myBase.myDataBase.pag.DataGet(sql);
            if (resultData && resultData.length > 0) {
                result = resultData as any[];
            }
            return result;
        } catch (e) {
            await this.__error("Erro ao executar SQL no RedShift.", "__BasePag", e);
            throw e;
        }
    }

    static async __log(message : string) : Promise<void> {
        await clsTools.pagConsole(`${message}`, FLG_DEBUG_CONSOLE_LOG, false, FLG_DEBUG_FILE_CONSOLE_LOG, FLG_MODULO)
    }

    static async __error(message : string, metodo : string = "", e: any) : Promise<void> {
        await clsTools.PagErrorException(FLG_MODULO, metodo, e, false, message, FLG_DEBUG_FILE_CONSOLE_LOG);
    }
}