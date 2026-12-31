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
Object.defineProperty(exports, "__esModule", { value: true });
class modelForcaVendaRoteiro_Report {
    constructor(parametro) {
        this.parametro = parametro;
    }
    list(filter) {
        return __awaiter(this, void 0, void 0, function* () {
            let result = [];
            try {
                let sql = `
                select 		r.roteiro_cd
                    ,       r.roteiro_data_lanc
                    ,       r.roteiro_data_prev_entrega
                    ,       r.roteiro_data_saida
                    ,       r.roteiro_data_retorno 
                    ,       p.nome_razao as motorista_nome
                    ,       coalesce(tc.total_item, 0) as total_item
                    ,       coalesce(cl.total_complemento, 0) as total_complemento
                from 		tbforca_venda_roteiro r
                left join   tbparticipante_bluesoft p on p.cdpessoabluesoft = r.cdpessoabluesoft_motorista
                left join   (select roteiro_cd
                                ,   count(distinct(roteiro_item_cd)) as total_item 
                             from   tbforca_venda_roteiro_item
                             group by roteiro_cd
                            ) tc on tc.roteiro_cd = r.roteiro_cd
                left join   (select roteiro_cd 
                                ,   count(distinct(roteiro_compl_cd)) as total_complemento 
                             from   tbforca_venda_roteiro_compl
                             group by roteiro_cd
                            ) cl on cl.roteiro_cd = r.roteiro_cd

                
                where		1 = 1 `;
                sql += this.filterPadrao(filter);
                result = yield this.parametro.__BasePag(sql);
            }
            catch (e) {
                throw e;
            }
            finally {
                return result;
            }
        });
    }
    item(filter) {
        return __awaiter(this, void 0, void 0, function* () {
            let result = [];
            try {
                let sql = `
                select 		i.roteiro_cd 
                        ,		g.descricao as grupo_economico_descricao
                        ,		p.cdpessoabluesoft
                        ,		p.cpf_cnpj 
                        ,		p.nome_razao
                        ,		e.endereco_uf 
                        ,   	i.numeropedido
                        ,   	i.df_nf_seq_blue
                        ,   	i.roteiro_status_entrega 
                        ,       r.roteiro_data_lanc
                        ,       r.roteiro_data_prev_entrega
                        ,       r.roteiro_data_saida
                        ,       r.roteiro_data_retorno 
                        ,		df.df_nf_numero
                        ,       df.df_data_emissao 
                        ,		v.volume
                        ,       coalesce(fv.numeropedidoexterno,'')  as numeropedidoexterno

                    from 		tbforca_venda_roteiro_item i
                    inner join 	tbforca_venda_roteiro r on r.roteiro_cd = i.roteiro_cd
                    left join   tbfaturamento_bluesoft f on f.df_nf_seq_blue = i.df_nf_seq_blue and f.op_cdoperacao = 1 and i.df_nf_seq_blue > 0 
                    left join   tbparticipante_bluesoft p on p.cdpessoabluesoft = f.cdpessoabluesoft_cliente
                    left join   tbgrupoeconomico g on g.cdgrupoeconomico = p.cdgrupoeconomico 
                    left join   tbparticipante_endereco e on e.cdparticipante = p.cdparticipante and e.endereco_tipo_cd = 1
                    left join   tbdocumentofiscal df on df.df_nf_seq_blue = i.df_nf_seq_blue
                    left join   tbfaturamento_bluesoft_fv fv on fv.numeropedido_fv = f.numeropedido_fv 
                    left join   (select 	i.df_nf_seq_blue as df_nf_seq_blue
                                        ,	sum( cast(i.df_nf_i_qtde / pr.pr_embalagemcompra_fator as numeric(13,0))) as volume 
                                    from tbdocumentofiscalitem i
                                    inner join tbproduto pr on pr.prb_cdprodutobluesoft = i.prb_cdprodutobluesoft
                                    group by i.df_nf_seq_blue
                                ) v on v.df_nf_seq_blue = i.df_nf_seq_blue 
                    where      1= 1 
            `;
                sql += this.filterPadrao(filter);
                result = yield this.parametro.__BasePag(sql);
            }
            catch (e) {
                throw e;
            }
            finally {
                return result;
            }
        });
    }
    filterPadrao(filter) {
        let sqlFilter = '';
        if (filter.roteiro_cd && filter.roteiro_cd > 0) {
            sqlFilter += ` and r.roteiro_cd = ${filter.roteiro_cd}`;
        }
        else {
            if (filter.data_criacao_ini) {
                sqlFilter += ` and r.roteiro_data_lanc >= '${filter.data_criacao_ini}'`;
            }
            if (filter.data_criacao_fim) {
                sqlFilter += ` and r.roteiro_data_lanc <= '${filter.data_criacao_fim}'`;
            }
        }
        /*
        if (filter.data_criacao_ini) {
        
            sqlFilter += ` and r.roteiro_data_lanc >= '${filter.data_criacao_ini}'`;
        }
        if (filter.data_criacao_fim) {
            sqlFilter += ` and r.roteiro_data_lanc <= '${filter.data_criacao_fim}'`;
        }*/
        return sqlFilter;
    }
}
exports.default = modelForcaVendaRoteiro_Report;
