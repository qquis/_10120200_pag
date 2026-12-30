
import { clsBase, clsTools } from "../../../model/modelbase";


/*  CONSTANTES _________________________________________________________________________________*/
    const SISTEMA_NUCLEO_PRC_CD = 0
    const FLG_DEBUG_CONSOLE_LOG : boolean = false
    const FLG_MODULO : string = "M0006 _ Força Venda Roteiros"
    const FLG_DEBUG_FILE_CONSOLE_LOG : string = ``

/*  ____________________________________________________________________________________________*/    

import modelForcaVendaRoteiro from "../model/model"


export default class serviceforcaVendaRoteiroRedShiftImport{ 

    static async start(parametros : any) : Promise<boolean> { 
        let resultSuccess : boolean = false;
        let processoParametro: any = parametros;
        try { 


            /*
            1) Obter os parâmetros necessários para a execução do serviço.
            ---------------------------------------------------------------------------------------------
            ---------------------------------------------------------------------------------------------
            ---------------------------------------------------------------------------------------------
            */

            processoParametro.__log = (message: string) => this.__log(message);
            processoParametro.__error = (message: string, metodo: string, e: any) => this.__error(message, metodo, e);

            
            let myModel : modelForcaVendaRoteiro = new modelForcaVendaRoteiro(parametros)
            

            /*OBTER BASE REDSHIFT*/
            await 
                myModel.baseRedShift.ObterDados((sql: string) => this.__BaseRedShift(sql));
            

            /*PROCESSAR DADOS OBTIDOS DO REDSHIFT*/
            await myModel.baseRedShift.ExportarParaBasePrime(100, (sql: string) => this.__ExecuteBasePrime(sql));

            
            
            myModel.Clear();
            resultSuccess = true;




        } catch (e) { 
            await this.__error("Start não executado.", "start", e);
            return false;
        } 
        finally { 
            return resultSuccess;
        }
    }

    static async __BaseRedShift(sql: string) : Promise<object> {
        try { 
            let myBase = new clsBase();
            return await myBase.myDataBase.redshift.DataGet(sql);
        } catch (e) {
            await this.__error("Erro ao executar SQL no RedShift.", "__BaseRedShift", e); 
            return {};

        }
    }

    static async __ExecuteBasePrime(sql: string) : Promise<number> {
        try {
            let myBase = new clsBase();
            return await myBase.myDataBase.pag.Execute(sql);
        } catch (e) {
            await this.__error("Erro ao executar SQL no BasePrime.", "__ExecuteBasePrime", e);
            return 0;
        }
    }


    static async __log(message : string) : Promise<void> {
        await clsTools.pagConsole(`${message}`, FLG_DEBUG_CONSOLE_LOG, false, FLG_DEBUG_FILE_CONSOLE_LOG, FLG_MODULO)
    }

    static async __error(message : string, metodo : string = "", e: any) : Promise<void> {
        await clsTools.PagErrorException(FLG_MODULO, metodo, e, false, message, FLG_DEBUG_FILE_CONSOLE_LOG);
    }

}