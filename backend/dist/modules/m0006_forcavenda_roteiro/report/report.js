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
const model_forcavendaRoteiro_Report_1 = __importDefault(require("../model/model.forcavendaRoteiro.Report"));
/*  CONSTANTES _________________________________________________________________________________*/
const SISTEMA_NUCLEO_PRC_CD = 0;
const FLG_DEBUG_CONSOLE_LOG = false;
const FLG_MODULO = "M0006 _ Força Venda Roteiro | REPORTS";
const FLG_DEBUG_FILE_CONSOLE_LOG = ``;
/*  ____________________________________________________________________________________________*/
class reportForcaVendaRoteiro {
    static list(filter) {
        return __awaiter(this, void 0, void 0, function* () {
            let model = new model_forcavendaRoteiro_Report_1.default({ __BasePag: this.__BasePag });
            return yield model.list(filter);
        });
    }
    static item(filter) {
        return __awaiter(this, void 0, void 0, function* () {
            let model = new model_forcavendaRoteiro_Report_1.default({ __BasePag: this.__BasePag });
            return yield model.item(filter);
        });
    }
    static __BasePag(sql) {
        return __awaiter(this, void 0, void 0, function* () {
            let result = [];
            try {
                let myBase = new modelbase_1.clsBase();
                let resultData = yield myBase.myDataBase.pag.DataGet(sql);
                if (resultData && resultData.length > 0) {
                    result = resultData;
                }
                return result;
            }
            catch (e) {
                yield this.__error("Erro ao executar SQL no RedShift.", "__BasePag", e);
                throw e;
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
exports.default = reportForcaVendaRoteiro;
