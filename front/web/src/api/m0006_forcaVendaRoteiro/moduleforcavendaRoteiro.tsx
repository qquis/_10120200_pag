import moduleUserConnect from "../m0001_sistema/moduleUserConnect"
import moduleDefault from '../module.default'







class moduleforcavendaRoteiro extends moduleDefault { 


    constructor(user: moduleUserConnect, sis_ac_cd: number) { 
        super(user, '/forca-venda-roteiro', sis_ac_cd)


        
    }



    async postAtualizarBaseFromRedShift(parametro: any) : Promise<any> {
        try {
            let url = `/service/integrar-baseredshift`
            let result = await this._postAPI(url, parametro)
            return result
        } catch(e) {
            throw new Error(`API ERROR: ${e}`); 
        }
    }

    async getRoteiro(parametro: any) : Promise<any> {
            try {
                let url =  `/report/list?filtrox=1`
                let result = await this._getAPI(url, parametro)
                return result

            } catch(e) {
                throw new Error(`API ERROR: ${e}`); 
            }
    }


    async getRoteiroItem(parametro: any) : Promise<any> {
            try {
                let url =  `/report/item?filtrox=1`
                let result = await this._getAPI(url, parametro)
                return result

            } catch(e) {
                throw new Error(`API ERROR: ${e}`); 
            }
    }


}




export { moduleforcavendaRoteiro }


