"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const modelbase_1 = require("../../../../model/modelbase");
class f0004_32_fv_roteiro_compl_crud {
    static sqlScript_VERSION() { return `f0004_32_1012020_fv_roteiro_compl_crud`; }
    static get(parametros) {
        let sql = `SELECT ${this.sqlScript_VERSION()} 
                        (      sqlcommand:= 'DBINSERT',
                                vroteiro_compl_seq:= ${parametros.roteiro_compl_seq},
                                vroteiro_cd:= ${parametros.roteiro_cd},
                                vroteiro_compl_cd:= ${parametros.roteiro_compl_cd},
                                vroteiro_compl_data:= '${modelbase_1.clsTools._datemomentDateToStr(parametros.roteiro_compl_data, "YYYY-MM-DD")}',
                                vroteiro_compl_vl_adicional:= ${parametros.roteiro_compl_vl_adicional},
                                vroteiro_compl_vl_desconto:= ${parametros.roteiro_compl_vl_desconto},
                                vroteiro_compl_motivo:= '${parametros.roteiro_compl_motivo}',
                                vcdpessoabluesoft_usuario:= ${parametros.cdpessoabluesoft_usuario}
                        );`;
        return sql;
    }
}
exports.default = f0004_32_fv_roteiro_compl_crud;
