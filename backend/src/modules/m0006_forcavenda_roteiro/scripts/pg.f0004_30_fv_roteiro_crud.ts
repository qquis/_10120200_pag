import { clsTools } from '../../../model/modelbase'

export default class f0004_30_fv_roteiro_crud {
        public static sqlScript_VERSION(): string {return `f0004_30_1012020_fv_roteiro_crud`}
        public static get(parametros : any): string {
                let sql =  `SELECT ` +  this.sqlScript_VERSION() + 
                        `(      sqlcommand:= 'DBINSERT',
                                vroteiro_seq:= ${parametros.roteiro_seq},
                                vroteiro_cd:= ${parametros.roteiro_cd},
                                vveiculo_bluesoft_cd:= ${parametros.vveiculo_bluesoft_cd},
                                vcdpessoabluesoft_motorista:= ${parametros.vcdpessoabluesoft_motorista},
                                vroteiro_descricao:= '${parametros.vroteiro_descricao}',
                                vroteiro_data_lanc:= '${parametros.vroteiro_data_lanc}',
                                vroteiro_data_prev_entrega:= '${parametros.vroteiro_data_prev_entrega}',
                                vroteiro_data_saida:= '${parametros.vroteiro_data_saida}',
                                vroteiro_data_retorno:= '${parametros.vroteiro_data_retorno}',
                                vroteiro_status:= ${parametros.vroteiro_status},
                                vroteiro_data_fechamento:= '${parametros.vroteiro_data_fechamento}'
                        )
                        );`


                return sql 
        }
}