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
const modelbase_1 = require("../../../model/modelbase");
/*  CONSTANTES _________________________________________________________________________________*/
const SISTEMA_NUCLEO_PRC_CD = 0;
const FLG_DEBUG_CONSOLE_LOG = false;
const FLG_MODULO = "M0006 _ Força Venda Roteiros";
const FLG_DEBUG_FILE_CONSOLE_LOG = ``;
/*  ____________________________________________________________________________________________*/
const script_1 = __importDefault(require("../scripts/script"));
class serviceforcaVendaRoteiroRedShiftImport {
    static start(parametros) {
        return __awaiter(this, void 0, void 0, function* () {
            let resultSuccess = false;
            let processoParametro;
            try {
                /*
                1) Obter os parâmetros necessários para a execução do serviço.
                ---------------------------------------------------------------------------------------------
                ---------------------------------------------------------------------------------------------
                ---------------------------------------------------------------------------------------------
                */
                yield this.__log("Obtendo parâmetros do serviço...");
                processoParametro = yield this.getParametros(parametros);
                /*
                2) Obter os dados do RedShift.
                ---------------------------------------------------------------------------------------------
                ---------------------------------------------------------------------------------------------
                ---------------------------------------------------------------------------------------------
                */
                yield this.__log("Obtendo dados do RedShift...");
                processoParametro = yield this.getDataRedShift(parametros);
            }
            catch (e) {
                this.__error("Start não executado.", "start", e);
            }
            finally {
                return resultSuccess;
            }
        });
    }
    static getParametros(parametro) {
        return __awaiter(this, void 0, void 0, function* () {
            let parametroResult = {};
            try {
                if (parametro.data_criacao_ini) {
                    parametroResult.data_criacao_ini = parametro.data_criacao_ini;
                }
                else {
                    const dataPadrao = modelbase_1.clsTools._datemomentDateToStr(modelbase_1.clsTools._datemomentSubtractDays(new Date(), 40), "YYYYMMDD");
                    parametroResult.data_criacao_ini = dataPadrao;
                }
                if (parametro.data_criacao_fim) {
                    parametroResult.data_criacao_fim = parametro.data_criacao_fim;
                }
                else {
                    const dataPadrao = modelbase_1.clsTools._datemomentDateToStr(modelbase_1.clsTools._datemomentSubtractDays(new Date(), 1), "YYYYMMDD");
                    parametroResult.data_criacao_fim = dataPadrao;
                }
            }
            catch (error) {
                yield this.__error("Erro ao obter parâmetros.", "getParametros", error);
            }
            return parametroResult;
        });
    }
    static getDataRedShift(parametro) {
        return __awaiter(this, void 0, void 0, function* () {
            let parametroResult = {};
            parametroResult = parametro;
            parametroResult.data = [];
            try {
                let myBase = new modelbase_1.clsBase();
                let result = yield myBase.myDataBase.redshift.DataGet(script_1.default.redSfhitRoteiro.redshift_SELECT(parametro));
                parametroResult.data = result;
            }
            catch (error) {
                yield this.__error("Erro ao obter dados do RedShift.", "getDataRedShift", error);
            }
            finally {
                return parametroResult;
            }
        });
    }
    static __log(message) {
        return __awaiter(this, void 0, void 0, function* () {
            yield modelbase_1.clsTools.pagConsole(message, FLG_DEBUG_CONSOLE_LOG, false, FLG_DEBUG_FILE_CONSOLE_LOG, FLG_MODULO);
        });
    }
    static __error(message_1) {
        return __awaiter(this, arguments, void 0, function* (message, metodo = "", e) {
            yield modelbase_1.clsTools.PagErrorException(FLG_MODULO, metodo, e, false, message, FLG_DEBUG_FILE_CONSOLE_LOG);
        });
    }
}
exports.default = serviceforcaVendaRoteiroRedShiftImport;
