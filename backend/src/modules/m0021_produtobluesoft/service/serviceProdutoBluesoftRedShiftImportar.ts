import { clsBase, clsTools } from '../../../model/modelbase';
import modelProdutoBluesoft from '../model/modelProdutoBluesoft';
import modelSistema from '../../m0001_sistema/model/model'
import reportProdutoBluesoftRedshift_Gtins from '../report/report.ProdutoBluesoft.Gtins.Redshift';


/*
imports que precisam ser acoplados no modelproduto futuramente
*/
import tbprodutobluesoft_gtins from '../tbs/tbprodutobluesoft_gtins';



/*  VARIAVEIS DEFAULT --------------------------------------------------------------------------*/
    const SISTEMA_NUCLEO_PRC_CD = 2102
    const FLG_DEBUG_CONSOLE_LOG : boolean = true
    const FLG_MODULO : string = "M0021-ProdutoBluesoft | IMPORT PRODUTO BLUESOFT REDSHIFT (LISTA GERAL)"
    const FLG_DEBUG_FILE_CONSOLE_LOG : string = `IMPORTACAO_PRODUTO_BLUESOFT`
/*  ------------------------------------------------------------------------------------------- */    


import reportProdutoBluesoftRedshift_Produto from '../report/report.ProdutoBluesoft.Produto.Redshift';

export default class serviceProdutoBluesoftRedShiftImportar  {


    static async start(parametros: any): Promise<void> {
        try { 

            await this.ImportarProduto(parametros);
            await this.ImportarGtins(parametros);




        } catch (e: any) {
            await this.__Error(`ERRO durante a inicialização da importação de produtos Redshift`, e);
        }
      
    }



    public static async ImportarProduto(parametros: any): Promise<void> {
          const myBase : clsBase = new clsBase()

        await this.__log(`Iniciando importação de produtos Redshift`)
        try { 
            
            let result = await reportProdutoBluesoftRedshift_Produto.get(parametros);
            let DataListProdutoBlueSoft: any[] = Array.isArray(result)
                ? result
                : (result != null ? [result] : []);

            result = []
            let sqlInsert : string = ""
            let imaxUpdate : number = await modelSistema.resources.Sistema.limiteRegBloqUpdateGet(SISTEMA_NUCLEO_PRC_CD)

            if (imaxUpdate == 0)
                imaxUpdate = 100
            let i : number = 0
            let iBlocoTotal : number = Math.ceil(DataListProdutoBlueSoft.length / imaxUpdate)
            let iBloco: number = 0
            
            await this.__log(`Iniciando processamento dos blocos - TOTAL ${iBlocoTotal}`)


            for await (const item of DataListProdutoBlueSoft) {
                let itemProdutoBluesoft: modelProdutoBluesoft = new modelProdutoBluesoft()
                await itemProdutoBluesoft.LerDadosRedShift(item)

                sqlInsert += itemProdutoBluesoft.sqlInserirDados_Redfhis(`DBINSERT`, {})
                i++;

                if (i >= imaxUpdate) {
                    await myBase.myDataBase.pag.Execute(sqlInsert);
                    sqlInsert = ""
                    i = 0
                    iBloco++
                    await this.__log(`Bloco de ${iBloco} / ${iBlocoTotal}`)
                }
            }

            
            if (sqlInsert.length > 0) {
                await this.__log(`Último Bloco Processado`)
                await myBase.myDataBase.pag.Execute(sqlInsert);
                
            }
            DataListProdutoBlueSoft = []


        } catch (e: any) {
            await this.__Error(`ERRO durante a importação de produtos Redshift`, e);
        }

        finally {
            await this.__log(`Importação de produtos Redshift finalizada`)
        }
    }

    public static async ImportarGtins(parametros: any): Promise<void> {
        let myBase : clsBase = new clsBase()

        try { 
            let result = await reportProdutoBluesoftRedshift_Gtins.get(parametros);
            let DataListGtins: any[] = Array.isArray(result)
                ? result
                : (result != null ? [result] : []);


            result = []
            let sqlInsert : string = ""
            let imaxUpdate : number = await modelSistema.resources.Sistema.limiteRegBloqUpdateGet(SISTEMA_NUCLEO_PRC_CD)

            if (imaxUpdate == 0)
                imaxUpdate = 100
            let i : number = 0
            let iBlocoTotal : number = Math.ceil(DataListGtins.length / imaxUpdate)
            let iBloco: number = 0
            
            await this.__log(`Iniciando processamento dos blocos - TOTAL ${iBlocoTotal}`)


            for await (const item of DataListGtins) {
                let itemGtins: tbprodutobluesoft_gtins = new tbprodutobluesoft_gtins()
                itemGtins.prbg_cdbarra_pk = item.prbg_cdbarra_pk
                itemGtins.prb_cdprodutobluesoft = item.prb_cdprodutobluesoft
                itemGtins.prbg_embalagem = item.prbg_embalagem
                
                sqlInsert += await itemGtins._Db_Pg_script('', false)
                i++;

                if (i >= imaxUpdate) {
                    await myBase.myDataBase.pag.Execute(sqlInsert);
                    sqlInsert = ""
                    i = 0
                    iBloco++
                    await this.__log(`Bloco de ${iBloco} / ${iBlocoTotal}`)
                }
            }

            if (sqlInsert.length > 0) {
                await this.__log(`Último Bloco Processado`)
                await myBase.myDataBase.pag.Execute(sqlInsert);
            }
            await this.__log(`Importação de GTINS Redshift finalizada`)


        } catch (e: any) {
            await this.__Error(`ERRO durante a importação de GTINS Redshift`, e);
        }

        finally {

            await this.__log(`Importação de GTINS Redshift finalizada`)
        }


    }

    private static async __log(message: string) {
        await clsTools.pagConsole(message, FLG_DEBUG_CONSOLE_LOG, false, FLG_DEBUG_FILE_CONSOLE_LOG, FLG_MODULO)
    }
    private static async __Error(message: string, e: any) {
        await clsTools.PagErrorException(FLG_MODULO, message, e, false, "ERROR importação de Produtos Bluesoft VIA API", FLG_DEBUG_FILE_CONSOLE_LOG)
    }




}