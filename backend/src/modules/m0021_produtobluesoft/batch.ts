import { clsTools } from '../../model/modelbase';

//import serviceSistema from './service/serviceSistema'

/*Controles de Baths */
import reportSistemaBatch from '../m9030_sistema_batch/report/report';
import modelsistema_ServiceBatch from '../m9030_sistema_batch/model/modelsistema_ServiceBatch';

import serviceProdutoBluesoft from './service/service';




export default class batch_module_m0021 { 
    
    static async start (sis_batch_run_seq: number) : Promise<boolean> {
        try {
            
            let sistema_batch : modelsistema_ServiceBatch = await reportSistemaBatch.ConsultarRegistroSisBath(sis_batch_run_seq);
            clsTools.pagConsole(`Importação de Produto acionada via BATCH SEQ ${sis_batch_run_seq} | Modulo ${sistema_batch.sistema_batch.module_cd} | Batch cd ${sistema_batch.sistema_batch.sis_batch_cd}`, true, false);


            let UltimaAlteracao: Date = new Date(); UltimaAlteracao.setHours(0, 0, 0, 0);
            
            let result: any = {}


            switch (sistema_batch.sistema_batch.sis_batch_cd) {
                case 95100: 
                    /* Processamento de produtos gerais executados de forma manual */
                    result = await serviceProdutoBluesoft.Importar.start({sis_batch_cd: sistema_batch.sistema_batch.sis_batch_cd, numeroDiasUltimaAlteracao: 30, ProcessarDadosFiscais: 0, UltimaAlteracao: 0})
                    break; 
                case 95101: 
                    /* Processamento de produtos gerais executados de automática */                
                    result = await serviceProdutoBluesoft.Importar.start({sis_batch_cd: sistema_batch.sistema_batch.sis_batch_cd, numeroDiasUltimaAlteracao: 5, ProcessarDadosFiscais: 0, UltimaAlteracao: 0})
                    break; 
                case 95102: 
                /* Processamento de produtos pendentes executados de forma automática */                
                    result = await serviceProdutoBluesoft.Importar.start({sis_batch_cd: sistema_batch.sistema_batch.sis_batch_cd, numeroDiasUltimaAlteracao: 1, ProcessarDadosFiscais: 1, UltimaAlteracao: clsTools._datemomentDateToStr(UltimaAlteracao, "YYYY-MM-DD HH:mm:ss")})
                    break; 
                default:
                    result = await serviceProdutoBluesoft.Importar.start({sis_batch_cd: 95102, numeroDiasUltimaAlteracao: 1, ProcessarDadosFiscais: 1, UltimaAlteracao: clsTools._datemomentDateToStr(UltimaAlteracao, "YYYY-MM-DD HH:mm:ss")})
                    break;
            }

            /* EXECUÇÃO DO PROCESSAMENTO DE PRODUTOS */
            if (result.NumeroItensProcessados && result.NumeroItensProcessados > 0) {
                clsTools.pagConsole(`Importação de Produto | Executando PROCESSAMENTO para os produtos importados | N. de itens ${result.NumeroItensProcessados} itens...`, true, false);
                await serviceProdutoBluesoft.ProcessarImportacoes.start({})
                clsTools.pagConsole(`IMPORTAÇÃO DE PRODUTO BLUESOFT API E PROCESSAMENTO FINALIZADA`, true, false);
            }

            return true 
        } catch (e) {
            return false;
        }
    }

    static async AtualizacaoDiaria() : Promise<boolean> {
        try {
            await serviceProdutoBluesoft.Importar.start({numeroDiasUltimaAlteracao: 5})

            /* EXECUÇÃO DO PROCESSAMENTO DE PRODUTOS */
            await serviceProdutoBluesoft.ProcessarImportacoes.start({})


            return true;
        } catch (e) {
            return false;
        }
    }   

}