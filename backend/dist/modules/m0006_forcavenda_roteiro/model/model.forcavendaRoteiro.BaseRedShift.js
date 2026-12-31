"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const script_1 = __importDefault(require("./scripts/script"));
/*TBS*/
const tbforca_venda_roteiro_1 = __importDefault(require("./tbs/tbforca_venda_roteiro"));
const tbforca_venda_roteiro_item_1 = __importDefault(require("./tbs/tbforca_venda_roteiro_item"));
const tbforca_venda_roteiro_compl_1 = __importDefault(require("./tbs/tbforca_venda_roteiro_compl"));
class modelForcaVendaRoteiro_BaseRedShift {
    constructor(parametros) {
        this.parametros = parametros;
        this.listAny_Roteiro = [];
        this.listAny_RoteiroItem = [];
        this.listAny_RoteiroCompl = [];
        this.redShiftDataGet = new modelBaseRedShift_DataGet(parametros);
        this.redShiftIntegrar = new modelBaseRedShift_Integrar(parametros);
    }
    ObterDados(funcaoDataGet) {
        return __awaiter(this, void 0, void 0, function* () {
            yield this.obter_Roteiro(funcaoDataGet);
            yield this.obter_RoteiroItem(funcaoDataGet);
            yield this.obter_RoteiroCompl(funcaoDataGet);
        });
    }
    obter_Roteiro(funcaoDataGet) {
        return __awaiter(this, void 0, void 0, function* () {
            this.listAny_Roteiro = yield this.redShiftDataGet.obter_Roteiro(funcaoDataGet);
        });
    }
    obter_RoteiroItem(funcaoDataGet) {
        return __awaiter(this, void 0, void 0, function* () {
            this.listAny_RoteiroItem = yield this.redShiftDataGet.obter_RoteiroItem(funcaoDataGet);
        });
    }
    obter_RoteiroCompl(funcaoDataGet) {
        return __awaiter(this, void 0, void 0, function* () {
            this.listAny_RoteiroCompl = yield this.redShiftDataGet.obter_Roteiro_compl(funcaoDataGet);
        });
    }
    ExportarParaBasePrime(NumRegByBloq, sqlExecute) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                if (!this.listAny_Roteiro || !this.listAny_Roteiro.length || this.listAny_Roteiro.length === 0) {
                    throw new Error("Nenhum dado encontrado para exportação.");
                }
                yield this.redShiftIntegrar.Exportar(this.listAny_Roteiro, this.listAny_RoteiroItem, this.listAny_RoteiroCompl, NumRegByBloq, sqlExecute);
                return 1;
            }
            catch (e) {
                throw e;
            }
        });
    }
    Clear() {
        this.listAny_Roteiro = [];
        this.listAny_RoteiroItem = [];
        this.listAny_RoteiroCompl = [];
    }
}
exports.default = modelForcaVendaRoteiro_BaseRedShift;
class modelBaseRedShift_DataGet {
    constructor(parametros) {
        this.parametros = parametros;
    }
    obter_Roteiro(funcaoDataGet) {
        return __awaiter(this, void 0, void 0, function* () {
            let result;
            try {
                yield this.obter_dadosLogInfo("Iniciando obtenção de dados do Roteiro");
                result = (yield funcaoDataGet(script_1.default.RedShift.Select_Roteiro(this.parametros)));
                return result;
            }
            catch (e) {
                throw e;
            }
        });
    }
    obter_RoteiroItem(funcaoDataGet) {
        return __awaiter(this, void 0, void 0, function* () {
            let result;
            try {
                yield this.obter_dadosLogInfo("Iniciando obtenção de dados do Roteiro Item");
                result = (yield funcaoDataGet(script_1.default.RedShift.Select_RoteiroItem(this.parametros)));
                return result;
            }
            catch (e) {
                throw e;
            }
        });
    }
    obter_Roteiro_compl(funcaoDataGet) {
        return __awaiter(this, void 0, void 0, function* () {
            let result;
            try {
                yield this.obter_dadosLogInfo("Iniciando obtenção de dados do Roteiro Compl");
                result = (yield funcaoDataGet(script_1.default.RedShift.Select_Roteiro_compl(this.parametros)));
                return result;
            }
            catch (e) {
                throw e;
            }
        });
    }
    obter_dadosLogInfo(message) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                yield this.parametros.__log(`Sub Classe modelBaseRedShift_DataGet - ${message}`);
                yield this.parametros.__log(`Sub Classe modelBaseRedShift_DataGet - Filtro informado Data Criação Inicial ${this.parametros.data_criacao_ini ? this.parametros.data_criacao_ini : ''}`);
                yield this.parametros.__log(`Sub Classe modelBaseRedShift_DataGet - Filtro informado Data Criação Final ${this.parametros.data_criacao_fim ? this.parametros.data_criacao_fim : ''}`);
            }
            catch (e) {
                throw e;
            }
        });
    }
}
class modelBaseRedShift_Integrar {
    constructor(parametros) {
        this.parametros = parametros;
    }
    Exportar(listAny_Roteiro, listAny_RoteiroItem, listAny_RoteiroCompl, NumRegByBloq, sqlExecute) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                yield this.parametros.__log(`Sub Classe modelBaseRedShift_Integrar - Iniciando exportação`);
                if (listAny_Roteiro && listAny_Roteiro.length) {
                    yield this.parametros.__log(`Sub Classe modelBaseRedShift_Integrar - (ROTEIRO) Iniciando exportação`);
                    yield this.ExportarRoteiro(listAny_Roteiro, NumRegByBloq, sqlExecute);
                    yield this.parametros.__log(`Sub Classe modelBaseRedShift_Integrar - (ROTEIRO) Finalizando exportação`);
                }
                if (listAny_RoteiroItem && listAny_RoteiroItem.length) {
                    yield this.parametros.__log(`Sub Classe modelBaseRedShift_Integrar - (ROTEIRO ITEM) Iniciando exportação`);
                    yield this.ExportarRoteiroItem(listAny_RoteiroItem, NumRegByBloq, sqlExecute);
                    yield this.parametros.__log(`Sub Classe modelBaseRedShift_Integrar - (ROTEIRO ITEM) Finalizando exportação`);
                }
                if (listAny_RoteiroCompl && listAny_RoteiroCompl.length) {
                    yield this.parametros.__log(`Sub Classe modelBaseRedShift_Integrar - (ROTEIRO COMPL) Iniciando exportação`);
                    yield this.ExportarRoteiroCompl(listAny_RoteiroCompl, NumRegByBloq, sqlExecute);
                    yield this.parametros.__log(`Sub Classe modelBaseRedShift_Integrar - (ROTEIRO COMPL) Finalizando exportação`);
                }
                return 0;
            }
            catch (e) {
                throw e;
            }
        });
    }
    ExportarRoteiro(listAny_Roteiro, NumeroDeRegistrosPorBlocoDeProcessamento, sqlExecute) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                if (!listAny_Roteiro || !listAny_Roteiro.length || listAny_Roteiro.length === 0) {
                    throw new Error("Nenhum dado encontrado para exportação.");
                }
                let iNumeroRegistrosPorBloco = NumeroDeRegistrosPorBlocoDeProcessamento > 0 ? NumeroDeRegistrosPorBlocoDeProcessamento : 100;
                let TotalRegistros = listAny_Roteiro.length;
                let NumeroBlocos = Math.trunc(TotalRegistros / iNumeroRegistrosPorBloco);
                let sql = "";
                let i = 0;
                let iBloco = 0;
                for (const row of listAny_Roteiro) {
                    sql += this.getSqlRoteiroInsert(row);
                    if (i >= iNumeroRegistrosPorBloco) {
                        yield this.parametros.__log(`Sub Classe modelBaseRedShift_Integrar - (ROTEIRO) Iniciando exportação do bloco ${iBloco + 1} de ${NumeroBlocos}`);
                        yield sqlExecute(sql);
                        sql = "";
                        i = 0;
                        iBloco++;
                    }
                    i++;
                }
                if (sql.length > 0) {
                    yield sqlExecute(sql);
                }
                return 1;
            }
            catch (e) {
                throw e;
            }
        });
    }
    ExportarRoteiroItem(listAny_RoteiroItem, NumeroDeRegistrosPorBlocoDeProcessamento, sqlExecute) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                if (!listAny_RoteiroItem || !listAny_RoteiroItem.length || listAny_RoteiroItem.length === 0) {
                    throw new Error("Nenhum dado encontrado para exportação.");
                }
                let iNumeroRegistrosPorBloco = NumeroDeRegistrosPorBlocoDeProcessamento > 0 ? NumeroDeRegistrosPorBlocoDeProcessamento : 100;
                let TotalRegistros = listAny_RoteiroItem.length;
                let NumeroBlocos = Math.trunc(TotalRegistros / iNumeroRegistrosPorBloco);
                let sql = "";
                let i = 0;
                let iBloco = 0;
                for (const row of listAny_RoteiroItem) {
                    sql += this.getSqlRoteiroItemInsert(row);
                    if (i >= iNumeroRegistrosPorBloco) {
                        yield this.parametros.__log(`Sub Classe modelBaseRedShift_Integrar - (ROTEIRO ITEM) Iniciando exportação do bloco ${iBloco + 1} de ${NumeroBlocos}`);
                        yield sqlExecute(sql);
                        sql = "";
                        i = 0;
                        iBloco++;
                    }
                    i++;
                }
                if (sql.length > 0) {
                    yield sqlExecute(sql);
                }
                return 1;
            }
            catch (e) {
                throw e;
            }
        });
    }
    ExportarRoteiroCompl(listAny_RoteiroCompl, NumeroDeRegistrosPorBlocoDeProcessamento, sqlExecute) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                if (!listAny_RoteiroCompl || !listAny_RoteiroCompl.length || listAny_RoteiroCompl.length === 0) {
                    throw new Error("Nenhum dado encontrado para exportação.");
                }
                let iNumeroRegistrosPorBloco = NumeroDeRegistrosPorBlocoDeProcessamento > 0 ? NumeroDeRegistrosPorBlocoDeProcessamento : 100;
                let TotalRegistros = listAny_RoteiroCompl.length;
                let NumeroBlocos = Math.trunc(TotalRegistros / iNumeroRegistrosPorBloco);
                let sql = "";
                let i = 0;
                let iBloco = 0;
                for (const row of listAny_RoteiroCompl) {
                    sql += this.getSqlRoteiroItemComplInsert(row);
                    if (i >= iNumeroRegistrosPorBloco) {
                        yield this.parametros.__log(`Sub Classe modelBaseRedShift_Integrar - (ROTEIRO ITEM COMPL) Iniciando exportação do bloco ${iBloco + 1} de ${NumeroBlocos}`);
                        yield sqlExecute(sql);
                        sql = "";
                        i = 0;
                        iBloco++;
                    }
                    i++;
                }
                if (sql.length > 0) {
                    yield sqlExecute(sql);
                }
                return 1;
            }
            catch (e) {
                throw e;
            }
        });
    }
    getSqlRoteiroItemInsert(RoteiroItem) {
        let tbItem = new tbforca_venda_roteiro_item_1.default();
        tbItem.bidingBaseRedShift(RoteiroItem);
        return script_1.default.PG.inserir_roteiro_item(tbItem);
    }
    getSqlRoteiroInsert(Roteiro) {
        let tbItem = new tbforca_venda_roteiro_1.default();
        tbItem.bidingBaseRedShift(Roteiro);
        return script_1.default.PG.inserir_roteiro(tbItem);
    }
    getSqlRoteiroItemComplInsert(RoteiroItemCompl) {
        let tbItem = new tbforca_venda_roteiro_compl_1.default();
        tbItem.bidingBaseRedShift(RoteiroItemCompl);
        return script_1.default.PG.inserir_roteiro_compl(tbItem);
    }
}
