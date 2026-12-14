


import { clsBase, clsTools } from '../../../model/modelbase';


export default class reportProdutoBluesoftRedshift_Gtins {
    
    static sql(parametro: any) : string {
        let sql = ``
     
        sql = 
                `            select    i.barra_key                as prbg_cdbarra_pk
                                  , p.produto_key             as prb_cdprodutobluesoft
                                  , e.embalagem_key           as prbg_Embalagem
                                  , e.nome                    as prbg_EmbalagemDescricao
                                  , p.fator_estoque           as prbg_EmbalagemProdutoFator_Estoque
                                  , CASE WHEN len(i.barra_key) = 8  THEN 'EAN8'
                                         WHEN len(i.barra_key) = 13 THEN 'EAN13'
                                         WHEN len(i.barra_key) = 14 THEN 'DUN14'
                                    ELSE 'PLU' END           as prbg_tipo
                          from item i
                          left JOIN produto_d p on i.produto_key = p.produto_key
                          left JOIN embalagem e ON e.embalagem_key = p.embalagem_key
                          where p.produto_key > 0
                            and coalesce(i.barra_key, 0) != 0
                `     

        return sql 
    }



   

    static async get(parametro : any) : Promise<any> {
        let result : any = { }



        try {
            let myBase : clsBase = new clsBase();
            result = await myBase.myDataBase.redshift.DataGet( this.sql(parametro));

            
        } catch (e) {
            clsTools.PagErrorException("reportProdutoBluesoftRedshift_Gtins", "get", e);
            throw new Error(`modules | ProdutoBluesoft | Error ${e}`)
        } finally {
            
            return result

        }
    }   
}   