"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const model_forcavendaRoteiro_BaseRedShift_1 = __importDefault(require("./model.forcavendaRoteiro.BaseRedShift"));
class modelForcaVendaRoteiro {
    constructor(parametros) {
        this.baseRedShift = new model_forcavendaRoteiro_BaseRedShift_1.default(parametros);
    }
    Clear() {
        this.baseRedShift.Clear();
    }
}
exports.default = modelForcaVendaRoteiro;
