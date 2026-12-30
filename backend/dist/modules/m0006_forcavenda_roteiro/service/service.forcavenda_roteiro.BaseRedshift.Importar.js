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
const model_1 = __importDefault(require("../model/model"));
class serviceforcaVendaRoteiroRedShiftImport {
    static start(parametros) {
        return __awaiter(this, void 0, void 0, function* () {
            let resultSuccess = false;
            let processoParametro = parametros;
            try {
                /*
                1) Obter os parâmetros necessários para a execução do serviço.
                ---------------------------------------------------------------------------------------------
                ---------------------------------------------------------------------------------------------
                ---------------------------------------------------------------------------------------------
                */
                processoParametro.__log = (message) => this.__log(message);
                processoParametro.__error = (message, metodo, e) => this.__error(message, metodo, e);
                let myModel = new model_1.default(parametros);
                /*OBTER BASE REDSHIFT*/
                yield myModel.baseRedShift.ObterDados((sql) => this.__BaseRedShift(sql));
                /*PROCESSAR DADOS OBTIDOS DO REDSHIFT*/
                yield myModel.baseRedShift.ExportarParaBasePrime(100, (sql) => this.__ExecuteBasePrime(sql));
                myModel.Clear();
                resultSuccess = true;
            }
            catch (e) {
                yield this.__error("Start não executado.", "start", e);
                return false;
            }
            finally {
                return resultSuccess;
            }
        });
    }
    static __BaseRedShift(sql) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                let myBase = new modelbase_1.clsBase();
                return yield myBase.myDataBase.redshift.DataGet(sql);
            }
            catch (e) {
                yield this.__error("Erro ao executar SQL no RedShift.", "__BaseRedShift", e);
                return {};
            }
        });
    }
    static __ExecuteBasePrime(sql) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                let myBase = new modelbase_1.clsBase();
                return yield myBase.myDataBase.pag.Execute(sql);
            }
            catch (e) {
                yield this.__error("Erro ao executar SQL no BasePrime.", "__ExecuteBasePrime", e);
                return 0;
            }
        });
    }
    static __log(message) {
        return __awaiter(this, void 0, void 0, function* () {
            yield modelbase_1.clsTools.pagConsole(`${message}`, FLG_DEBUG_CONSOLE_LOG, false, FLG_DEBUG_FILE_CONSOLE_LOG, FLG_MODULO);
        });
    }
    static __error(message_1) {
        return __awaiter(this, arguments, void 0, function* (message, metodo = "", e) {
            yield modelbase_1.clsTools.PagErrorException(FLG_MODULO, metodo, e, false, message, FLG_DEBUG_FILE_CONSOLE_LOG);
        });
    }
}
exports.default = serviceforcaVendaRoteiroRedShiftImport;
