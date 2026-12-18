import { clsBase, clsTools } from "../../../model/modelbase";


const myBase : clsBase = new clsBase();

export default class reportForcaVendaRoteiro_item  {
    public static sql(filter : any) : string {

        let sql = 
         `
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
                from 		tbforca_venda_roteiro_item i
                inner join 	tbforca_venda_roteiro r on r.roteiro_cd = i.roteiro_cd
                left join   tbfaturamento_bluesoft f on f.df_nf_seq_blue = i.df_nf_seq_blue and f.op_cdoperacao = 1 and i.df_nf_seq_blue > 0 
                left join   tbparticipante_bluesoft p on p.cdpessoabluesoft = f.cdpessoabluesoft_cliente
                left join   tbgrupoeconomico g on g.cdgrupoeconomico = p.cdgrupoeconomico 
                left join   tbparticipante_endereco e on e.cdparticipante = p.cdparticipante and e.endereco_tipo_cd = 1
                left join   tbdocumentofiscal df on df.df_nf_seq_blue = i.df_nf_seq_blue
                left join   (select 	i.df_nf_seq_blue as df_nf_seq_blue
                                    ,	sum( cast(i.df_nf_i_qtde / pr.pr_embalagemcompra_fator as numeric(13,0))) as volume 
                                from tbdocumentofiscalitem i
                                inner join tbproduto pr on pr.prb_cdprodutobluesoft = i.prb_cdprodutobluesoft
                                group by i.df_nf_seq_blue
                            ) v on v.df_nf_seq_blue = i.df_nf_seq_blue 
                where      1= 1 
        `


         if (filter.roteiro_cd) {
            sql += ` and r.roteiro_cd = ${filter.roteiro_cd}`
         }
        

         return sql 

    }

    public static async get(filter : any) : Promise<object> {
        let result = { }
        try {
            result = await myBase.myDataBase.pag.DataGet( this.sql(filter));
        } catch (e) {
            clsTools.pagConsole(`reportForcaVendaRoteiro_List | get \n Error: ${e}`);
        
        } finally {
            
            return result
        }
    } 

}