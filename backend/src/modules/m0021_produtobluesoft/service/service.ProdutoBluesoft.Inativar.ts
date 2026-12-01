import { clsTools, clsBase } from '../../../model/modelbase';
import bluesoftapi from "../../Apis/bluesoftApi/api";

/*  VARIAVEIS DEFAULT --------------------------------------------------------------------------*/
    const SISTEMA_NUCLEO_PRC_CD = 100700015
    const FLG_DEBUG_CONSOLE_LOG : boolean = false
    const FLG_MODULO : string = "M0021-PRODUTO | Service.ProdutoBluesoft.Inativar"
    const FLG_DEBUG_FILE_CONSOLE_LOG : string = ``
/*  ------------------------------------------------------------------------------------------- */    


export default class serviceProdutoBluesoftInativar {
    private static async __log(message: string) { 
        await clsTools.pagConsole(`${FLG_MODULO} - ${message}`, FLG_DEBUG_CONSOLE_LOG, false, FLG_DEBUG_FILE_CONSOLE_LOG)
    }
    private static async __error(message: string, error: any) {
        await clsTools.PagErrorException(FLG_MODULO, message, error, false, ``, FLG_DEBUG_FILE_CONSOLE_LOG)
    }

    static async start(parametro: any): Promise<void> {

        try { 

            await this.__log(`Parâmetro recebido: ${JSON.stringify(parametro)}`)

            if (!parametro || !parametro.prb_cdprodutobluesoft) {
                await this.__log(` Parâmetro 'prb_cdprodutobluesoft' é obrigatório`);
                return;
            }
            await this.inativar(parametro.prb_cdprodutobluesoft);



        } catch (error) {
            await this.__error(`Erro ao iniciar inativação do produto Bluesoft`, error);
        }

    }


    static async inativar(prb_cdprodutobluesoft: number): Promise<void> {
      try {
        let myclsBase : clsBase = new clsBase();
        let myApiBluesoft = new bluesoftapi();
        let result = await myApiBluesoft.produto.getProduto(prb_cdprodutobluesoft);
        if (result.data.data) {
            let dadosProduto = result.data.data[0]

            // Montar o objeto para inativação
            const objetoAtualizacao = {
                status: "INATIVO"
             
            };


            const url = `/comercial/produtos/${prb_cdprodutobluesoft}`;
            await this.__log(`Inativando produto Bluesoft: ${prb_cdprodutobluesoft}`);


            await myclsBase.blueSoftApi.api_put(url, objetoAtualizacao);
        } else { 
            await this.__log(`Produto Bluesoft não encontrado: ${prb_cdprodutobluesoft}`);
        }
        } catch (error) {
            await this.__error(`Erro ao inativar produto Bluesoft`, error);
        }
    }


}