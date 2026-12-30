"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class forcavendaRoteiro_RedShift_sqlScript_Select_Roteiros {
    static VERSION() {
        return "";
    }
    static get(parametros) {
        let sql = `          select     cast(0 as int)                                as roteiro_seq 
                                    ,   roteiro_entrega_key                           as roteiro_cd 
                                    ,   coalesce(veiculo_entrega_key,0)               as veiculo_bluesoft_cd 
                                    ,   coalesce(motorista_key,0)                     as cdpessoabluesoft_motorista 
                                    ,   data_criacao                                  as roteiro_data_lanc 
                                    ,   coalesce(previsao_data_entrega, '1900-01-01') as roteiro_data_prev_entrega 
                                    ,   coalesce(data_hora_saida, '1900-01-01')       as roteiro_data_saida 
                                    ,   coalesce(data_hora_retorno,'1900-01-01')      as roteiro_data_retorno 
                                    ,   coalesce(descricao,'')                        as roteiro_descricao  
                                    ,   coalesce(roteiro_grupo_key,0)                 as roteiro_grupo_cd  
                                    ,   coalesce(valor_desconto,0)                    as roteiro_valor_desconto   
                                    ,   coalesce(motivo_cancelamento,'')              as roteiro_motivo_cancelamento 
                                    ,   coalesce(data_cancelamento,'1900-01-01')      as roteiro_data_cancelamento 
                                    ,   case when coalesce(data_cancelamento, '1900-01-01') != '1900-01-01' then 1 else 0 end  as roteiro_status 
                                    ,   cast(coalesce(data_hora_saida, '1900-01-01') as date)   as roteiro_data_fechamento 
                              from      roteiro_entrega 
                              where     1 = 1 
                              and       data_criacao >= '${parametros.data_criacao_ini}' 
                              and       data_criacao <= '${parametros.data_criacao_fim}'

                    `;
        return sql;
    }
}
exports.default = forcavendaRoteiro_RedShift_sqlScript_Select_Roteiros;
