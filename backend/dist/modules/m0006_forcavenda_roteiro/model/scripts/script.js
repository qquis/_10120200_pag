"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const modelbase_1 = require("../../../../model/modelbase");
/*BASE REDSHIFT*/
const redshift_sqlScript_Select_Roteiro_1 = __importDefault(require("./redshift.sqlScript.Select.Roteiro"));
const redshift_sqlScript_Select_RoteiroItem_1 = __importDefault(require("./redshift.sqlScript.Select.RoteiroItem"));
const redshift_sqlScript_Select_Roteiro_compl_1 = __importDefault(require("./redshift.sqlScript.Select.Roteiro_compl"));
const pg_f0004_30_fv_roteiro_crud_1 = __importDefault(require("./pg.f0004_30_fv_roteiro_crud"));
const pg_f0004_31_fv_roteiro_item_crud_1 = __importDefault(require("./pg.f0004_31_fv_roteiro_item_crud"));
const pg_f0004_32_fv_roteiro_compl_crud_1 = __importDefault(require("./pg.f0004_32_fv_roteiro_compl_crud"));
class forcavendaRoteiroScript_RedShift {
    static Select_Roteiro(parametro) {
        return redshift_sqlScript_Select_Roteiro_1.default.get(this.getParametro(parametro));
    }
    static Select_RoteiroItem(parametro) {
        return redshift_sqlScript_Select_RoteiroItem_1.default.get(this.getParametro(parametro));
    }
    static Select_Roteiro_compl(parametro) {
        return redshift_sqlScript_Select_Roteiro_compl_1.default.get(this.getParametro(parametro));
    }
    static getParametro(parametro) {
        let data_criacao_ini = new Date();
        data_criacao_ini.setDate(data_criacao_ini.getDate() - 60);
        let data_criacao_fim = new Date();
        data_criacao_fim.setDate(data_criacao_fim.getDate() - 1);
        if (parametro && parametro.data_criacao_ini) {
            data_criacao_ini = modelbase_1.clsTools._datemomentDatStrToDate(parametro.data_criacao_ini, "YYYY-MM-DD");
        }
        if (parametro && parametro.data_criacao_fim) {
            data_criacao_fim = modelbase_1.clsTools._datemomentDatStrToDate(parametro.data_criacao_fim, "YYYY-MM-DD");
        }
        return {
            data_criacao_ini: modelbase_1.clsTools._datemomentDateToStr(data_criacao_ini, "YYYY-MM-DD"),
            data_criacao_fim: modelbase_1.clsTools._datemomentDateToStr(data_criacao_fim, "YYYY-MM-DD")
        };
    }
}
class forcavendaRoteiroScript_PG {
    static inserir_roteiro(item) {
        return pg_f0004_30_fv_roteiro_crud_1.default.get(item);
    }
    static inserir_roteiro_item(item) {
        return pg_f0004_31_fv_roteiro_item_crud_1.default.get(item);
    }
    static inserir_roteiro_compl(item) {
        return pg_f0004_32_fv_roteiro_compl_crud_1.default.get(item);
    }
}
class forcavendaRoteiroScripts {
}
forcavendaRoteiroScripts.RedShift = forcavendaRoteiroScript_RedShift;
forcavendaRoteiroScripts.PG = forcavendaRoteiroScript_PG;
exports.default = forcavendaRoteiroScripts;
