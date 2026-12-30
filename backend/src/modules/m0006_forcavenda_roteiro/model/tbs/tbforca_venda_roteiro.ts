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

        bidingBaseRedShift(item : any) { 
            this.roteiro_seq = 0;
            this.roteiro_cd = item.roteiro_cd;
            this.veiculo_bluesoft_cd = item.veiculo_bluesoft_cd;
            this.cdpessoabluesoft_motorista = item.cdpessoabluesoft_motorista;
            this.roteiro_descricao = item.roteiro_descricao;
            this.roteiro_data_lanc = item.roteiro_data_lanc;
            this.roteiro_data_prev_entrega = item.roteiro_data_prev_entrega;
            this.roteiro_data_saida = item.roteiro_data_saida;
            this.roteiro_data_retorno = item.roteiro_data_retorno;
            this.roteiro_status = item.roteiro_status;
            this.roteiro_data_fechamento = item.roteiro_data_fechamento;
        }




        
        
}