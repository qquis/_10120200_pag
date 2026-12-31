"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class forcavendaRoteiro_RedShift_sqlScript_Select_Roteiros {
    static VERSION() {
        return "";
    }
    static get(parametros) {
        let sql = `          select     cast(0 as int) as roteiro_compl_seq
                                      , coalesce(c.roteiro_entrega_key,0) as roteiro_cd
                                      , coalesce(c.log_roteiro_entrega_key,0) as roteiro_compl_cd
                                      , coalesce(c.data, '1900-01-01') as roteiro_compl_data
                                      , coalesce(c.valor_adicional,0) as roteiro_compl_vl_adicional
                                      , coalesce(c.valor_desconto,0) as roteiro_compl_vl_desconto
                                      , coalesce(c.motivo,'') as roteiro_compl_motivo
                                      , coalesce(c.usuario_key,0) as cdpessoabluesoft_usuario
                              from       log_roteiro_entrega c
                              inner join roteiro_entrega     r on c.roteiro_entrega_key = r.roteiro_entrega_key
                              where     1 = 1 
                              and       r.data_criacao >= '${parametros.data_criacao_ini}' 
                              and       r.data_criacao <= '${parametros.data_criacao_fim}'

                    `;
        return sql;
    }
}
exports.default = forcavendaRoteiro_RedShift_sqlScript_Select_Roteiros;
