export default class tbforca_venda_roteiro {
        roteiro_seq	: number
        roteiro_cd	: number
        veiculo_bluesoft_cd 	: number
        cdpessoabluesoft_motorista	: number
        roteiro_descricao : string
        roteiro_data_lanc : Date
        roteiro_data_prev_entrega : Date
        roteiro_data_saida : Date
        roteiro_data_retorno : Date
        roteiro_status : number
        roteiro_data_fechamento : Date
        constructor() 
        {
            this.roteiro_seq = 0;
            this.roteiro_cd = 0;
            this.veiculo_bluesoft_cd = 0;
            this.cdpessoabluesoft_motorista = 0;
            this.roteiro_descricao = '';
            this.roteiro_data_lanc = new Date();
            this.roteiro_data_prev_entrega = new Date();
            this.roteiro_data_saida = new Date();
            this.roteiro_data_retorno = new Date();
            this.roteiro_status = 0;
            this.roteiro_data_fechamento = new Date();
        }
        
}