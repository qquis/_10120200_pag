import { clsTools } from "../../../model/modelbase";

import forcavendaRoteiroScripts from "./scripts/script"


/*TBS*/
import tbforca_venda_roteiro from "./tbs/tbforca_venda_roteiro";
import tbforca_venda_roteiro_item from "./tbs/tbforca_venda_roteiro_item";





export default class modelForcaVendaRoteiro_BaseRedShift {
    parametros: any
    redShiftDataGet: modelBaseRedShift_DataGet
    redShiftIntegrar: modelBaseRedShift_Integrar
    listAny_Roteiro: any[]
    listAny_RoteiroItem: any[]
    constructor(parametros: any) {

        this.parametros = parametros;
        this.listAny_Roteiro = [];
        this.listAny_RoteiroItem = [];
        this.redShiftDataGet = new modelBaseRedShift_DataGet(parametros);
        this.redShiftIntegrar = new modelBaseRedShift_Integrar(parametros);

    }

    async ObterDados(funcaoDataGet: (sql: string) => Promise<object> ): Promise<void> {

          await this.obter_Roteiro(funcaoDataGet);
          await this.obter_RoteiroItem(funcaoDataGet);
    }

    async obter_Roteiro(funcaoDataGet: (sql: string) => Promise<object>) { 
          this.listAny_Roteiro = await this.redShiftDataGet.obter_Roteiro(funcaoDataGet);
    }

    async obter_RoteiroItem(funcaoDataGet: (sql: string) => Promise<object>) { 
          this.listAny_RoteiroItem = await this.redShiftDataGet.obter_RoteiroItem(funcaoDataGet);
    }

    async ExportarParaBasePrime(NumRegByBloq: number
            , sqlExecute: (sql: string) => Promise<number>
    
        ): Promise<number> {

        try { 

            if (!this.listAny_Roteiro || !this.listAny_Roteiro.length || this.listAny_Roteiro.length === 0) {
                throw new Error("Nenhum dado encontrado para exportação.");
            }

            await this.redShiftIntegrar.Exportar(this.listAny_Roteiro, this.listAny_RoteiroItem, NumRegByBloq, sqlExecute);

            return 1;

        } catch(e) {
            throw e;
        }

    }

    Clear() { 
        this.listAny_Roteiro = [];
        this.listAny_RoteiroItem = [];
    }




}





class modelBaseRedShift_DataGet { 
    parametros: any
        constructor(parametros: any) {

        this.parametros = parametros;

    }

    async obter_Roteiro(funcaoDataGet: (sql: string) => Promise<object>) : Promise<any[]> { 
          
        let result : any[];
        try { 

            await this.obter_dadosLogInfo("Iniciando obtenção de dados do Roteiro");
            result = await funcaoDataGet(forcavendaRoteiroScripts.RedShift.Select_Roteiro(this.parametros)) as any[];
            return result;
        } catch(e) {
            throw e;
        }
    }



    async obter_RoteiroItem(funcaoDataGet: (sql: string) => Promise<object>) : Promise<any[]> { 
          
        let result : any[];
        try { 
            await this.obter_dadosLogInfo("Iniciando obtenção de dados do Roteiro Item");
            result = await funcaoDataGet(forcavendaRoteiroScripts.RedShift.Select_RoteiroItem(this.parametros)) as any[];
            return result;
        } catch(e) {
            throw e;
        }
    }

    async obter_dadosLogInfo(message: string) {
        try {
            await this.parametros.__log(`Sub Classe modelBaseRedShift_DataGet - ${message}`);
            await this.parametros.__log(`Sub Classe modelBaseRedShift_DataGet - Filtro informado Data Criação Inicial ${this.parametros.data_criacao_ini? this.parametros.data_criacao_ini : ''}`);
            await this.parametros.__log(`Sub Classe modelBaseRedShift_DataGet - Filtro informado Data Criação Final ${this.parametros.data_criacao_fim? this.parametros.data_criacao_fim : ''}`);
        } catch(e) {
            throw e;
        }
    }


}


class modelBaseRedShift_Integrar { 
    parametros: any
    constructor(parametros: any) {
        this.parametros = parametros;
    }


    async Exportar(listAny_Roteiro: any[], listAny_RoteiroItem: any[], NumRegByBloq: number
            , sqlExecute: (sql: string) => Promise<number>
    
        ): Promise<number> {

        try {

            await this.parametros.__log(`Sub Classe modelBaseRedShift_Integrar - Iniciando exportação`);

            if (listAny_Roteiro && listAny_Roteiro.length) {
                await this.parametros.__log(`Sub Classe modelBaseRedShift_Integrar - (ROTEIRO) Iniciando exportação`);
                //await this.ExportarRoteiro(listAny_Roteiro, NumRegByBloq, sqlExecute);
                await this.parametros.__log(`Sub Classe modelBaseRedShift_Integrar - (ROTEIRO) Finalizando exportação`);
            }

            if (listAny_RoteiroItem && listAny_RoteiroItem.length) {
                await this.parametros.__log(`Sub Classe modelBaseRedShift_Integrar - (ROTEIRO ITEM) Iniciando exportação`);
                //console.log(listAny_RoteiroItem)
                await this.ExportarRoteiroItem(listAny_RoteiroItem, NumRegByBloq, sqlExecute);
                await this.parametros.__log(`Sub Classe modelBaseRedShift_Integrar - (ROTEIRO ITEM) Finalizando exportação`);
            }

            return 0;

        } catch(e) {
            throw e;
        }

    }

    async ExportarRoteiro(listAny_Roteiro: any[], NumeroDeRegistrosPorBlocoDeProcessamento: number
            , sqlExecute: (sql: string) => Promise<number>
    
        ): Promise<number> {

        try { 

            if (!listAny_Roteiro || !listAny_Roteiro.length || listAny_Roteiro.length === 0) {
                throw new Error("Nenhum dado encontrado para exportação.");
            }

            

            let iNumeroRegistrosPorBloco = NumeroDeRegistrosPorBlocoDeProcessamento > 0 ? NumeroDeRegistrosPorBlocoDeProcessamento : 100;
            let TotalRegistros = listAny_Roteiro.length;
            let NumeroBlocos = Math.trunc(TotalRegistros / iNumeroRegistrosPorBloco);
            let sql = ""
            let i : number = 0;
            let iBloco : number = 0;
            for (const row of listAny_Roteiro) {

                sql += this.getSqlRoteiroInsert(row);

                if ( i >= iNumeroRegistrosPorBloco ) {
                    await this.parametros.__log(`Sub Classe modelBaseRedShift_Integrar - (ROTEIRO) Iniciando exportação do bloco ${iBloco + 1} de ${NumeroBlocos}`);
                    await sqlExecute(sql);
                    sql = "";
                    i = 0;
                    iBloco++;
                }
                i++;
            }
            if (sql.length > 0) {
                await sqlExecute(sql);
            }

            return 1

        } catch(e) {
            throw e;
        }

    }

    async ExportarRoteiroItem(listAny_RoteiroItem: any[], NumeroDeRegistrosPorBlocoDeProcessamento: number
            , sqlExecute: (sql: string) => Promise<number>
    
        ): Promise<number> {

        try { 

            if (!listAny_RoteiroItem || !listAny_RoteiroItem.length || listAny_RoteiroItem.length === 0) {
                throw new Error("Nenhum dado encontrado para exportação.");
            }

            

            let iNumeroRegistrosPorBloco = NumeroDeRegistrosPorBlocoDeProcessamento > 0 ? NumeroDeRegistrosPorBlocoDeProcessamento : 100;
            let TotalRegistros = listAny_RoteiroItem.length;
            let NumeroBlocos = Math.trunc(TotalRegistros / iNumeroRegistrosPorBloco);
            let sql = ""
            let i : number = 0;
            let iBloco : number = 0;
            for (const row of listAny_RoteiroItem) {
                sql += this.getSqlRoteiroItemInsert(row);
                if ( i >= iNumeroRegistrosPorBloco ) {
                    await this.parametros.__log(`Sub Classe modelBaseRedShift_Integrar - (ROTEIRO ITEM) Iniciando exportação do bloco ${iBloco + 1} de ${NumeroBlocos}`);
                    await sqlExecute(sql);
                    sql = "";
                    i = 0;
                    iBloco++;
                }
                i++;
            }
            if (sql.length > 0) {
                await sqlExecute(sql);
            }

            return 1

        } catch(e) {
            throw e;
        }

    }


    private getSqlRoteiroItemInsert(RoteiroItem : any) : string {
        let tbItem = new tbforca_venda_roteiro_item();
        tbItem.bidingBaseRedShift(RoteiroItem);
        return forcavendaRoteiroScripts.PG.inserir_roteiro_item(tbItem);
    }


    private getSqlRoteiroInsert(Roteiro : any) : string {
        let tbItem = new tbforca_venda_roteiro();
        tbItem.bidingBaseRedShift(Roteiro);
        return forcavendaRoteiroScripts.PG.inserir_roteiro(tbItem);
    }



}