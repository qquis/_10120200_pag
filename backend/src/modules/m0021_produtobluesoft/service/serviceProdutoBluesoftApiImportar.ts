import { clsBase, clsTools } from '../../../model/modelbase';

import modelProdutoBluesoft from '../model/modelProdutoBluesoft';
import modelfc_figurafiscal_produto from '../../../modules/m0040_fiscal/model/modelfc_figura_produto';


import bluesoftapi from "../../Apis/bluesoftApi/api";
import serviceSistemaLog from '../../m9020_sistema_log/service/service.SistemaLog';

//import serviceProdutoBluesoftProcessarImportacoes from './serviceProdutoBluesoftProcessarImportacoes';
//import sistemaServiceProcedimento from 'src/modules/m9030_sistema_batch/service/serviceSistemaProcedimento';



/*  VARIAVEIS DEFAULT --------------------------------------------------------------------------*/
    const SISTEMA_NUCLEO_PRC_CD = 210010
    const FLG_DEBUG_CONSOLE_LOG : boolean = true
    const FLG_MODULO : string = "M0021-ProdutoBluesoft | IMPORT PRODUTO BLUESOFT API"
    const FLG_DEBUG_FILE_CONSOLE_LOG : string = `IMPORTACAO_PRODUTO_BLUESOFT`
/*  ------------------------------------------------------------------------------------------- */    


const moduleLog = 'M0021';

export default class serviceProdutoBluesoftApiImportar  {


    public static async start(parametro: any) : Promise<any> {
        
        let result : any = { result: false, message: 'Processo realizado com sucesso' }


        
        let listaDeResultsApis: any[] = []
        let listaDeProdutos: modelProdutoBluesoft[] = []
        try { 
                


                //1) LER PARAMETROS RECIBIDOS 
                let parametroSet = await this.ParametrosSets(parametro)
                result = { ...result, ...parametroSet }
                result.NumeroItensProcessados = 0


                await this.__log(`Parâmetros recebidos para importação: ${JSON.stringify(parametroSet)}`)


                
                //2) OBTER LISTA DE PRODUTOS A SEREM IMPORTADOS DA API
                listaDeResultsApis = await this.ObterDadosDaApi(parametroSet)




                

                //3) MONTAR LISTA DE PRODUTOS
                if (!listaDeResultsApis || listaDeResultsApis.length === 0) {
                    await this.__log('Nenhum produto encontrado na API para importação com os dados informados no parâmetro')
                    return result
                }
                listaDeProdutos = await this.MontarListaDeProdutos(listaDeResultsApis, parametroSet)



                //4) PROCESSAR LISTA DE PRODUTOS
                await this.ProcessarListaDeProdutos(listaDeProdutos, parametroSet)

                result.NumeroItensProcessados = listaDeProdutos.length




        } catch (e) {
                await clsTools.PagErrorException('M0021', 'serviceProdutoBluesoftImportar.start', e, false, JSON.stringify(parametro), FLG_DEBUG_FILE_CONSOLE_LOG)
                return { result: false, message: `Erro ao importar produto(s): ${e}` }
        } finally {
                return result;
        }



    }


    public static async ParametrosSets(parametro: any): Promise<any> {
        const produtoKey = parametro.produtoKey || 0;

        let ProcessarDadosFiscais = parametro.ProcessarDadosFiscais || 0
        if (produtoKey != 0) {
            ProcessarDadosFiscais = 1
        }

        let dadosParametros: any = { 
            sis_batch_cd: parametro.sis_batch_cd || 0,
            produtoKey,
            numeroDiasUltimaAlteracao: parametro.numeroDiasUltimaAlteracao || 0,
            ProcessarDadosFiscais: ProcessarDadosFiscais
        }

        let ProcedimentoExecutadoHoje : any = await serviceSistemaLog.Registrar.LogNucleoProcedimentoUltimaExecucao(SISTEMA_NUCLEO_PRC_CD);
        if (ProcedimentoExecutadoHoje && ProcedimentoExecutadoHoje.ultimaExecucao) {
            if (ProcedimentoExecutadoHoje.executadoHoje) {
                dadosParametros.UltimaAlteracao = ProcedimentoExecutadoHoje.ultimaExecucao || clsTools._datemomentDatStrToDate("1900-01-01 01:01:01", "YYYY-MM-DD HH:mm:ss")
                dadosParametros.executadoHoje = ProcedimentoExecutadoHoje.executadoHoje || false
            } else { 
                dadosParametros.UltimaAlteracao = parametro.UltimaAlteracao || clsTools._datemomentDatStrToDate("1900-01-01 01:01:01", "YYYY-MM-DD HH:mm:ss")
                dadosParametros.executadoHoje = ProcedimentoExecutadoHoje.executadoHoje || false
            }
        }


        

        

        return dadosParametros;
    }

    private static async ObterDadosDaApi(parametro: any) : Promise<any[]> {
        let myBlueSoftApi: bluesoftapi = new bluesoftapi()
        let RESULT: any[] = []
        try { 
            
            
            /*Buscando produtos de acordo com o codigo informado */
            if (parametro.produtoKey && parametro.produtoKey > 0) {
                
                await this.__log(`Obtendo dados do produto com produtoKey ${parametro.produtoKey}`)

                let myBlueSoftApi: bluesoftapi = new bluesoftapi()
                let item = await myBlueSoftApi.produto.getProduto(parametro.produtoKey)
                if (item && item.data && item.data.data && item.data.data.length > 0) {
                    RESULT.push(item.data.data[0])
                }
            }



            /*Buscando Quando o código não é informado */
            if (!parametro.produtoKey || parametro.produtoKey === 0) {
                        
                
                /* Quando não for informado o código do produto, realiza a gravação de log de processamento de lista  */
                await serviceSistemaLog.Registrar.registrarLogResumido(SISTEMA_NUCLEO_PRC_CD, `F0021_PROD_API`, `Atualização de Produtos via API`)


                let resultListApi : any = {}
                if (parametro.sis_batch_cd === 95102) {
                    /*BUscando o produto para atualização diária recorrente por hora */
                    await this.__log(`Obtendo dados do produto com produtoKey - ATUALIZAÇÃO RECORRENTE BATCH CD 95102 _ DATA INFORMADA ${parametro.UltimaAlteracao}`)
                    resultListApi = await myBlueSoftApi.produto.listPendenteHoje(parametro.UltimaAlteracao)

                } else {
                    /*BUscando produtos de outros tipos de batchs */
                    await this.__log(`Obtendo dados do produto com produtoKey - ATUALIZAÇÃO RECORRENTE OUTROS BATCHS ( BATCH ${parametro.sis_batch_cd} )`)
                    if (parametro.numeroDiasUltimaAlteracao && parametro.numeroDiasUltimaAlteracao > 0) {
                        await this.__log(`Código do Produto não informado, buscando produtos alterados nos últimos ${parametro.numeroDiasUltimaAlteracao} dias`)
                        resultListApi = await myBlueSoftApi.produto.listalteracaoDX(parametro.numeroDiasUltimaAlteracao)
                    }
                    else { 
                        await this.__log(`Código do Produto não informado, buscando todos os produtos (parâmetro de número de dias não definido)`)
                        resultListApi = await myBlueSoftApi.produto.listall()
                    }
                }
                if (resultListApi) {
                    
                    RESULT.push(...resultListApi)
                    
                }

            }
        }
        catch (e) {
            await this.__Error('(ObterDadosDaApi)', e)
        }
        finally {
            return RESULT;
        }

    }


    private static async MontarListaDeProdutos(listProdutos: any[], parametro: any): Promise<modelProdutoBluesoft[]> {
        let result: modelProdutoBluesoft[] = [];
        for await (const item of listProdutos) {
            let myitem: modelProdutoBluesoft = new modelProdutoBluesoft();
            await myitem.LerOsDadosDaAPI(item);
            result.push(myitem);
        }
        return result;
    }

    private static async ProcessarListaDeProdutos(listaDeProdutos: modelProdutoBluesoft[], parametro: any): Promise<void> {
        try { 



            if (!listaDeProdutos || listaDeProdutos.length === 0) {
                await this.__log('Nenhum produto encontrado na API para importação com os dados informados no parâmetro')
                return
            }


            let myDataBase : clsBase = new clsBase();

            let iNumeroDeRegistroPorBloco : number = 100
            let i: number = 0
            let iBloco: number = 1
            let iBlocoTotal: number = Math.round(listaDeProdutos.length / iNumeroDeRegistroPorBloco)
            if (listaDeProdutos.length < iNumeroDeRegistroPorBloco) {
                iNumeroDeRegistroPorBloco = listaDeProdutos.length - 1
            }


            this.__log(`Iniciando processamento de ${listaDeProdutos.length} produtos importados da API, em blocos de ${iNumeroDeRegistroPorBloco} produtos por vez`)

            let sql = ``
            let listaProdutosProcessados = ``
            for await (const myitem of listaDeProdutos) {
             
                sql += await myitem.sqlInserirDados_API(`DBINSERT_API`, parametro)
                
                listaProdutosProcessados += myitem.prb_cdprodutobluesoft_pk + ", "


                if (parametro.ProcessarDadosFiscais && parametro.ProcessarDadosFiscais === 1) {
                    let mfiguraFiscal : modelfc_figurafiscal_produto = new modelfc_figurafiscal_produto();
                        mfiguraFiscal.prb_cdprodutobluesoft = myitem.prb_cdprodutobluesoft_pk;
                        sql += await mfiguraFiscal.getInsertScriptByProdutoBluesoft(myitem.prb_cdprodutobluesoft_pk);
                }

                if (i >= iNumeroDeRegistroPorBloco) {
                    await this.__log(`Atualizando produtos importados Bloco de ${iBloco}/${iBlocoTotal} | (parâmetro ProcessarDadosFiscais: ${parametro.ProcessarDadosFiscais === 1 ? 'SIM' : 'NÃO'}) PRODUTOS: [${listaProdutosProcessados}]`)
                    await myDataBase.myDataBase.pag.Execute(sql)
                    iBloco++
                    i = 0
                    sql = ""
                }
                i++

            }

            if (sql.trim() != "") {
                await this.__log(`Atualizando produtos importados Bloco de ${iBloco}/${iBlocoTotal} | (parâmetro ProcessarDadosFiscais: ${parametro.ProcessarDadosFiscais === 1 ? 'SIM' : 'NÃO'}) PRODUTOS [${listaProdutosProcessados}]`)
                await myDataBase.myDataBase.pag.Execute(sql)
            }   

        } catch (e) {
            await this.__Error('(ProcessarListaDeProdutos)', e)
        }
        finally {
            await this.__log(`Processamento finalizado, ${listaDeProdutos.length} produtos importados com sucesso`)
            return
        }
    
    }

  


    private static async __log(message: string) {
        await clsTools.pagConsole(message, FLG_DEBUG_CONSOLE_LOG, false, FLG_DEBUG_FILE_CONSOLE_LOG, FLG_MODULO)
    }
    private static async __Error(message: string, e: any) {
        await clsTools.PagErrorException(FLG_MODULO, message, e, false, "ERROR importação de Produtos Bluesoft VIA API", FLG_DEBUG_FILE_CONSOLE_LOG)
    }

}
