
import { clsTools } from '../../model/modelbase';
import modelsistema_nucleo_procedimento from '../m9030_sistema_batch/model/modelsistema_nucleo_procedimento';
import serviceForcaVendaRoteiro from './service/service'

export default class batch_module_m0006 {


    static async Procedimento(sistema_nucleo_procedimento: modelsistema_nucleo_procedimento) : Promise<boolean> {
        
        try { 

        
            return true;

        } catch (e) {
            await clsTools.PagErrorException(`M0080`, `batch_module_m0005.Procedimento Error`, e)
            return false;
        } finally {
            await clsTools.pagConsole(`Procedimento ${sistema_nucleo_procedimento.sis_nucleo_prc_descricao} finalizado`, true)
            return true;
        }

    }

        static async AtualizacaoDiaria() : Promise<boolean> {
        
        try { 
            let dataInicial : Date = clsTools._datemomentSubtractDays(new Date(), 30)
            let dataFinal : Date = new Date()

            let parametroRoteiro = { 
                data_criacao_ini: clsTools._datemomentDateToStr(dataInicial, "YYYY-MM-DD"),
                data_criacao_fim: clsTools._datemomentDateToStr(dataFinal, "YYYY-MM-DD")
            }
            await serviceForcaVendaRoteiro.roteiroRedShiftImport.start(parametroRoteiro)
            
            
            return true;

        } catch (e) {
            await clsTools.PagErrorException(`M0080`, `batch_module_m0005.Procedimento Error`, e)
            return false;
        } finally {
            await clsTools.pagConsole(`Procedimento ${"Atualizacao Diaria"} finalizado`, true)
            return true;
        }

    }
  
  

}
