export default class tbforca_venda_roteiro_compl {
        roteiro_compl_seq: number
        roteiro_cd: number
        roteiro_compl_cd: number
        roteiro_compl_data: Date
        roteiro_compl_vl_adicional: number
        roteiro_compl_vl_desconto: number
        roteiro_compl_motivo: string
        cdpessoabluesoft_usuario: number
        constructor() 
        {

            this.roteiro_compl_seq = 0;
            this.roteiro_cd = 0;
            this.roteiro_compl_cd = 0;
            this.roteiro_compl_data = new Date();
            this.roteiro_compl_vl_adicional = 0;
            this.roteiro_compl_vl_desconto = 0;
            this.roteiro_compl_motivo = '';
            this.cdpessoabluesoft_usuario = 0;
        }

        bidingBaseRedShift(item : any) { 
            if (item) { 
                this.roteiro_compl_seq = item.roteiro_compl_seq ?? 0;
                this.roteiro_cd = item.roteiro_cd ?? 0;
                this.roteiro_compl_cd = item.roteiro_compl_cd ?? 0;
                this.roteiro_compl_data = item.roteiro_compl_data ? new Date(item.roteiro_compl_data) : new Date();
                this.roteiro_compl_vl_adicional = item.roteiro_compl_vl_adicional ?? 0;
                this.roteiro_compl_vl_desconto = item.roteiro_compl_vl_desconto ?? 0;
                this.roteiro_compl_motivo = item.roteiro_compl_motivo ?? '';
                this.cdpessoabluesoft_usuario = item.cdpessoabluesoft_usuario ?? 0;
            }
        }




        
        
}