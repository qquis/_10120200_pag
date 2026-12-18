
import { clsBase, clsTools } from "../../../model/modelbase";


/*  CONSTANTES _________________________________________________________________________________*/
    const SISTEMA_NUCLEO_PRC_CD = 0
    const FLG_DEBUG_CONSOLE_LOG : boolean = false
    const FLG_MODULO : string = "M0006 _ Força Venda Roteiros"
    const FLG_DEBUG_FILE_CONSOLE_LOG : string = ``

/*  ____________________________________________________________________________________________*/    



import forcavendaRoteiroScripts from "../scripts/script";
import modelForcaVendaRoteiro_roteiro from "../model/model";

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

                await this.__log("Obtendo parâmetros do serviço...");
                processoParametro = await this.getParametros(parametros);



            /*
            2) Obter os dados do RedShift.
            ---------------------------------------------------------------------------------------------
            ---------------------------------------------------------------------------------------------
            ---------------------------------------------------------------------------------------------
            */

                await this.__log("Obtendo dados do RedShift...");
                processoParametro = await this.getDataRedShift(processoParametro);




            console.log(processoParametro.data);





        } catch (e) { 
            this.__error("Start não executado.", "start", e);
        } 
        finally { 
            return resultSuccess;
        }
    }

    static async getParametros(parametro : any) : Promise<any> {
        let parametroResult : any = {};
        
        
        try { 
            if (parametro.data_criacao_ini) {
                parametroResult.data_criacao_ini = parametro.data_criacao_ini;
            } else { 
                    const dataPadrao = clsTools._datemomentDateToStr(
                        clsTools._datemomentSubtractDays(new Date(), 40),
                        "YYYYMMDD"
                    );
                parametroResult.data_criacao_ini = dataPadrao;
            }
            if (parametro.data_criacao_fim) {
                parametroResult.data_criacao_fim = parametro.data_criacao_fim;
            } else { 
                    const dataPadrao = clsTools._datemomentDateToStr(
                        clsTools._datemomentSubtractDays(new Date(), 1),
                        "YYYYMMDD"
                    );
                    parametroResult.data_criacao_fim = dataPadrao;
            }
        } catch (error) { 
            await this.__error("Erro ao obter parâmetros.", "getParametros", error);
        }
        return parametroResult;

    }

    static async getDataRedShift(parametro : any) : Promise<any> {
        
        let parametroResult : any = {};
            parametroResult = parametro;
            parametroResult.data = [];
        
        try { 

            let myBase = new clsBase();
            let result = await myBase.myDataBase.redshift.DataGet(forcavendaRoteiroScripts.redSfhitRoteiro.redshift_SELECT(parametro))
            parametroResult.data = result;


        } catch (error) { 
            await this.__error("Erro ao obter dados do RedShift.", "getDataRedShift", error);
        } finally { 
            return parametroResult;
        } 
        
    }

    static async processarImportacao(parametro : any) : Promise<void> {
        try { 
            let dataRedShift = await this.getDataRedShift(parametro);
            // Processar os dados obtidos do RedShift
        } catch (error) { 
            await this.__error("Erro ao processar importação.", "processarImportacao", error);
        }
    }

    static async __log(message : string) : Promise<void> {
        await clsTools.pagConsole(message, FLG_DEBUG_CONSOLE_LOG, false, FLG_DEBUG_FILE_CONSOLE_LOG, FLG_MODULO)
    }

    static async __error(message : string, metodo : string = "", e: any) : Promise<void> {
        await clsTools.PagErrorException(FLG_MODULO, metodo, e, false, message, FLG_DEBUG_FILE_CONSOLE_LOG);
    }

}