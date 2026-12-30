
import modelForcaVendaRoteiro_BaseRedShift from "./model.forcavendaRoteiro.BaseRedShift"
export default class modelForcaVendaRoteiro{

    baseRedShift: modelForcaVendaRoteiro_BaseRedShift
    constructor(parametros: any) { 
 

        
        this.baseRedShift = new modelForcaVendaRoteiro_BaseRedShift(parametros)
    }

    Clear() { 
        this.baseRedShift.Clear();
    }


    



}