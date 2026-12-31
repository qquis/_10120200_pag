import { clsTools } from "../../../../model/modelbase";


/*BASE REDSHIFT*/
import forcavendaRoteiro_RedShift_sqlScript_Select_Roteiros from "./redshift.sqlScript.Select.Roteiro";
import forcavendaRoteiro_RedShift_sqlScript_Select_RoteiroItem from "./redshift.sqlScript.Select.RoteiroItem";
import forcavendaRoteiro_RedShift_sqlScript_Select_Roteiro_compl from "./redshift.sqlScript.Select.Roteiro_compl";
import f0004_30_fv_roteiro_crud from './pg.f0004_30_fv_roteiro_crud'
import f0004_31_fv_roteiro_item_crud from './pg.f0004_31_fv_roteiro_item_crud'
import f0004_32_fv_roteiro_compl_crud from './pg.f0004_32_fv_roteiro_compl_crud'




class forcavendaRoteiroScript_RedShift {

    static Select_Roteiro (parametro: any) : string {
        return forcavendaRoteiro_RedShift_sqlScript_Select_Roteiros.get(this.getParametro(parametro))
    }

    static Select_RoteiroItem (parametro: any) : string {
        return forcavendaRoteiro_RedShift_sqlScript_Select_RoteiroItem.get(this.getParametro(parametro))
    }

    static Select_Roteiro_compl (parametro: any) : string {
        return forcavendaRoteiro_RedShift_sqlScript_Select_Roteiro_compl.get(this.getParametro(parametro))
    }

    static getParametro(parametro: any) : any {
                
        
        let data_criacao_ini = new Date();
              data_criacao_ini.setDate(data_criacao_ini.getDate() - 60);
        let data_criacao_fim = new Date();
              data_criacao_fim.setDate(data_criacao_fim.getDate() - 1);


        if (parametro && parametro.data_criacao_ini) { 
            data_criacao_ini = clsTools._datemomentDatStrToDate(parametro.data_criacao_ini, "YYYY-MM-DD");
        } 

        if (parametro && parametro.data_criacao_fim) { 
            data_criacao_fim = clsTools._datemomentDatStrToDate(parametro.data_criacao_fim, "YYYY-MM-DD");
        } 

        return {
            data_criacao_ini: clsTools._datemomentDateToStr(data_criacao_ini, "YYYY-MM-DD"),
            data_criacao_fim: clsTools._datemomentDateToStr(data_criacao_fim, "YYYY-MM-DD")
        }
    }
}

class forcavendaRoteiroScript_PG {
    static inserir_roteiro(item: any) : string {
        return f0004_30_fv_roteiro_crud.get(item)
    }
    static inserir_roteiro_item(item: any) : string {
        return f0004_31_fv_roteiro_item_crud.get(item)
    }
    static inserir_roteiro_compl(item: any) : string {
        return f0004_32_fv_roteiro_compl_crud.get(item)
    }
}


export default class forcavendaRoteiroScripts { 
    static RedShift = forcavendaRoteiroScript_RedShift;
    static PG = forcavendaRoteiroScript_PG;

    

}