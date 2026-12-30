import { clsTools } from '../../../../model/modelbase'

export default class f0004_30_fv_roteiro_item_crud {
        public static sqlScript_VERSION(): string {return `f0004_31_1012020_fv_roteiro_item_crud`}
        public static get(itemRoteiro : any): string {
                let sql =  ` SELECT ${f0004_30_fv_roteiro_item_crud.sqlScript_VERSION()} 
                            (    sqlcommand:= 'DBINSERT'
                             ,   vroteiro_item_seq:=  ${itemRoteiro.roteiro_item_seq} 
                             ,   vcdpessoabluesoft_cliente:=  '${itemRoteiro.cdpessoabluesoft_cliente}' 
                             ,	 vroteiro_cd:=  '${itemRoteiro.roteiro_cd}'
                             ,	 vroteiro_item_cd:=  '${itemRoteiro.roteiro_item_cd}'
                             ,	 vnumeropedido:=  '${itemRoteiro.numeropedido}' 
                             ,	 vdf_nf_seq_blue:=  '${itemRoteiro.df_nf_seq_blue}'
                             ,	 vroteiro_obs:= ' ${itemRoteiro.roteiro_obs ? itemRoteiro.roteiro_obs.Replace("'", "") : ""} ' 
                             ,	 vroteiro_frete_percentual:=  ${itemRoteiro.roteiro_frete_percentual}
                             ,	 vroteiro_frete_valor:= ${itemRoteiro.roteiro_frete_valor} 
                             ,	 vroteiro_tipo_calculo:= ' ${itemRoteiro.roteiro_tipo_calculo} ' 
                             ,	 vroteiro_remunerar_nao_entregue:=  '${itemRoteiro.roteiro_remunerar_nao_entregue}' 
                             ,	 vroteiro_ordem:=  '${itemRoteiro.roteiro_ordem}'   
                             ,	 vroteiro_tipo_origem:= ' ${itemRoteiro.roteiro_tipo_origem} ' 
                             ,	 vroteiro_status_entrega:= ' ${itemRoteiro.roteiro_status_entrega} ' 
                             ,	 vroteiro_obs_key:=  '${itemRoteiro.roteiro_obs_key}'  
                             ,	 vroteiro_obs_nao_entregue:= ' ${itemRoteiro.roteiro_obs_nao_entregue} ' 
                            );  ;
                `


                return sql 
        }
}