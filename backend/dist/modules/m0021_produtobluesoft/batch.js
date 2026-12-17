"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const modelbase_1 = require("../../model/modelbase");
//import serviceSistema from './service/serviceSistema'
/*Controles de Baths */
const report_1 = __importDefault(require("../m9030_sistema_batch/report/report"));
const service_1 = __importDefault(require("./service/service"));
class batch_module_m0021 {
    static start(sis_batch_run_seq) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                let sistema_batch = yield report_1.default.ConsultarRegistroSisBath(sis_batch_run_seq);
                modelbase_1.clsTools.pagConsole(`Importação de Produto acionada via BATCH SEQ ${sis_batch_run_seq} | Modulo ${sistema_batch.sistema_batch.module_cd} | Batch cd ${sistema_batch.sistema_batch.sis_batch_cd}`, true, false);
                let UltimaAlteracao = new Date();
                UltimaAlteracao.setHours(0, 0, 0, 0);
                let result = {};
                switch (sistema_batch.sistema_batch.sis_batch_cd) {
                    case 95100:
                        /* Processamento de produtos gerais executados de forma manual */
                        result = yield service_1.default.Importar.start({ sis_batch_cd: sistema_batch.sistema_batch.sis_batch_cd, numeroDiasUltimaAlteracao: 30, ProcessarDadosFiscais: 0, UltimaAlteracao: 0 });
                        break;
                    case 95101:
                        /* Processamento de produtos gerais executados de automática */
                        result = yield service_1.default.Importar.start({ sis_batch_cd: sistema_batch.sistema_batch.sis_batch_cd, numeroDiasUltimaAlteracao: 5, ProcessarDadosFiscais: 0, UltimaAlteracao: 0 });
                        break;
                    case 95102:
                        /* Processamento de produtos pendentes executados de forma automática */
                        result = yield service_1.default.Importar.start({ sis_batch_cd: sistema_batch.sistema_batch.sis_batch_cd, numeroDiasUltimaAlteracao: 1, ProcessarDadosFiscais: 1, UltimaAlteracao: modelbase_1.clsTools._datemomentDateToStr(UltimaAlteracao, "YYYY-MM-DD HH:mm:ss") });
                        break;
                    default:
                        result = yield service_1.default.Importar.start({ sis_batch_cd: 95102, numeroDiasUltimaAlteracao: 1, ProcessarDadosFiscais: 1, UltimaAlteracao: modelbase_1.clsTools._datemomentDateToStr(UltimaAlteracao, "YYYY-MM-DD HH:mm:ss") });
                        break;
                }
                /* EXECUÇÃO DO PROCESSAMENTO DE PRODUTOS */
                if (result.NumeroItensProcessados && result.NumeroItensProcessados > 0) {
                    modelbase_1.clsTools.pagConsole(`Importação de Produto | Executando PROCESSAMENTO para os produtos importados | N. de itens ${result.NumeroItensProcessados} itens...`, true, false);
                    yield service_1.default.ProcessarImportacoes.start({});
                    modelbase_1.clsTools.pagConsole(`IMPORTAÇÃO DE PRODUTO BLUESOFT API E PROCESSAMENTO FINALIZADA`, true, false);
                }
                return true;
            }
            catch (e) {
                return false;
            }
        });
    }
    static AtualizacaoDiaria() {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                yield service_1.default.Importar.start({ numeroDiasUltimaAlteracao: 5 });
                /* EXECUÇÃO DO PROCESSAMENTO DE PRODUTOS */
                yield service_1.default.ProcessarImportacoes.start({});
                return true;
            }
            catch (e) {
                return false;
            }
        });
    }
}
exports.default = batch_module_m0021;
