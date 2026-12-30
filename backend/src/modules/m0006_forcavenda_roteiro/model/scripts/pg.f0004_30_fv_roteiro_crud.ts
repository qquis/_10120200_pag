import { clsTools } from '../../../../model/modelbase'

export default class f0004_30_fv_roteiro_crud {
        public static sqlScript_VERSION(): string {return `f0004_30_1012020_fv_roteiro_crud`}
        public static get(parametros : any): string {
                let sql =  `SELECT ` +  this.sqlScript_VERSION() + 
                        `(      sqlcommand:= 'DBINSERT',
                                vroteiro_seq:= ${parametros.roteiro_seq},
                                vroteiro_cd:= ${parametros.roteiro_cd},
                                vveiculo_bluesoft_cd:= ${parametros.veiculo_bluesoft_cd},
                                vcdpessoabluesoft_motorista:= ${parametros.cdpessoabluesoft_motorista},
                                vroteiro_descricao:= '${parametros.roteiro_descricao}',
                                vroteiro_data_lanc:= '${clsTools._datemomentDateToStr(parametros.roteiro_data_lanc, "YYYY-MM-DD")}',
                                vroteiro_data_prev_entrega:= '${clsTools._datemomentDateToStr(parametros.roteiro_data_prev_entrega, "YYYY-MM-DD")}',
                                vroteiro_data_saida:= '${clsTools._datemomentDateToStr(parametros.roteiro_data_saida, "YYYY-MM-DD hh:mm:ss")}',
                                vroteiro_data_retorno:= '${clsTools._datemomentDateToStr(parametros.roteiro_data_retorno, "YYYY-MM-DD hh:mm:ss")}',
                                vroteiro_status:= ${parametros.roteiro_status},
                                vroteiro_data_fechamento:= '${clsTools._datemomentDateToStr(parametros.roteiro_data_fechamento, "YYYY-MM-DD")}'
                        );`


                return sql 
        }
}