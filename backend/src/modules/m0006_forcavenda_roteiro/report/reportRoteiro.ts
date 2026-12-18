import { clsBase, clsTools } from "../../../model/modelbase";


const myBase : clsBase = new clsBase();

export default class reportForcaVendaRoteiro_List  {
    public static sql(filter : any) : string {

        let sql = 
         `
            select 		r.roteiro_cd
                ,       r.roteiro_data_lanc
                ,       r.roteiro_data_prev_entrega
                ,       r.roteiro_data_saida
                ,       r.roteiro_data_retorno 
            from 		tbforca_venda_roteiro r
            where		1 = 1 `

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