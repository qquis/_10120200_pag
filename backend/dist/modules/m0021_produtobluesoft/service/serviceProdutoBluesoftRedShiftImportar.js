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
var __asyncValues = (this && this.__asyncValues) || function (o) {
    if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
    var m = o[Symbol.asyncIterator], i;
    return m ? m.call(o) : (o = typeof __values === "function" ? __values(o) : o[Symbol.iterator](), i = {}, verb("next"), verb("throw"), verb("return"), i[Symbol.asyncIterator] = function () { return this; }, i);
    function verb(n) { i[n] = o[n] && function (v) { return new Promise(function (resolve, reject) { v = o[n](v), settle(resolve, reject, v.done, v.value); }); }; }
    function settle(resolve, reject, d, v) { Promise.resolve(v).then(function(v) { resolve({ value: v, done: d }); }, reject); }
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const modelbase_1 = require("../../../model/modelbase");
const modelProdutoBluesoft_1 = __importDefault(require("../model/modelProdutoBluesoft"));
const model_1 = __importDefault(require("../../m0001_sistema/model/model"));
const report_ProdutoBluesoft_Gtins_Redshift_1 = __importDefault(require("../report/report.ProdutoBluesoft.Gtins.Redshift"));
/*
imports que precisam ser acoplados no modelproduto futuramente
*/
const tbprodutobluesoft_gtins_1 = __importDefault(require("../tbs/tbprodutobluesoft_gtins"));
/*  VARIAVEIS DEFAULT --------------------------------------------------------------------------*/
const SISTEMA_NUCLEO_PRC_CD = 2102;
const FLG_DEBUG_CONSOLE_LOG = true;
const FLG_MODULO = "M0021-ProdutoBluesoft | IMPORT PRODUTO BLUESOFT REDSHIFT (LISTA GERAL)";
const FLG_DEBUG_FILE_CONSOLE_LOG = `IMPORTACAO_PRODUTO_BLUESOFT`;
/*  ------------------------------------------------------------------------------------------- */
const report_ProdutoBluesoft_Produto_Redshift_1 = __importDefault(require("../report/report.ProdutoBluesoft.Produto.Redshift"));
class serviceProdutoBluesoftRedShiftImportar {
    static start(parametros) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                yield this.ImportarProduto(parametros);
                yield this.ImportarGtins(parametros);
            }
            catch (e) {
                yield this.__Error(`ERRO durante a inicialização da importação de produtos Redshift`, e);
            }
        });
    }
    static ImportarProduto(parametros) {
        return __awaiter(this, void 0, void 0, function* () {
            var _a, e_1, _b, _c;
            const myBase = new modelbase_1.clsBase();
            yield this.__log(`Iniciando importação de produtos Redshift`);
            try {
                let result = yield report_ProdutoBluesoft_Produto_Redshift_1.default.get(parametros);
                let DataListProdutoBlueSoft = Array.isArray(result)
                    ? result
                    : (result != null ? [result] : []);
                result = [];
                let sqlInsert = "";
                let imaxUpdate = yield model_1.default.resources.Sistema.limiteRegBloqUpdateGet(SISTEMA_NUCLEO_PRC_CD);
                if (imaxUpdate == 0)
                    imaxUpdate = 100;
                let i = 0;
                let iBlocoTotal = Math.ceil(DataListProdutoBlueSoft.length / imaxUpdate);
                let iBloco = 0;
                yield this.__log(`Iniciando processamento dos blocos - TOTAL ${iBlocoTotal}`);
                try {
                    for (var _d = true, DataListProdutoBlueSoft_1 = __asyncValues(DataListProdutoBlueSoft), DataListProdutoBlueSoft_1_1; DataListProdutoBlueSoft_1_1 = yield DataListProdutoBlueSoft_1.next(), _a = DataListProdutoBlueSoft_1_1.done, !_a; _d = true) {
                        _c = DataListProdutoBlueSoft_1_1.value;
                        _d = false;
                        const item = _c;
                        let itemProdutoBluesoft = new modelProdutoBluesoft_1.default();
                        yield itemProdutoBluesoft.LerDadosRedShift(item);
                        sqlInsert += itemProdutoBluesoft.sqlInserirDados_Redfhis(`DBINSERT`, {});
                        i++;
                        if (i >= imaxUpdate) {
                            yield myBase.myDataBase.pag.Execute(sqlInsert);
                            sqlInsert = "";
                            i = 0;
                            iBloco++;
                            yield this.__log(`Bloco de ${iBloco} / ${iBlocoTotal}`);
                        }
                    }
                }
                catch (e_1_1) { e_1 = { error: e_1_1 }; }
                finally {
                    try {
                        if (!_d && !_a && (_b = DataListProdutoBlueSoft_1.return)) yield _b.call(DataListProdutoBlueSoft_1);
                    }
                    finally { if (e_1) throw e_1.error; }
                }
                if (sqlInsert.length > 0) {
                    yield this.__log(`Último Bloco Processado`);
                    yield myBase.myDataBase.pag.Execute(sqlInsert);
                }
                DataListProdutoBlueSoft = [];
            }
            catch (e) {
                yield this.__Error(`ERRO durante a importação de produtos Redshift`, e);
            }
            finally {
                yield this.__log(`Importação de produtos Redshift finalizada`);
            }
        });
    }
    static ImportarGtins(parametros) {
        return __awaiter(this, void 0, void 0, function* () {
            var _a, e_2, _b, _c;
            let myBase = new modelbase_1.clsBase();
            try {
                let result = yield report_ProdutoBluesoft_Gtins_Redshift_1.default.get(parametros);
                let DataListGtins = Array.isArray(result)
                    ? result
                    : (result != null ? [result] : []);
                result = [];
                let sqlInsert = "";
                let imaxUpdate = yield model_1.default.resources.Sistema.limiteRegBloqUpdateGet(SISTEMA_NUCLEO_PRC_CD);
                if (imaxUpdate == 0)
                    imaxUpdate = 100;
                let i = 0;
                let iBlocoTotal = Math.ceil(DataListGtins.length / imaxUpdate);
                let iBloco = 0;
                yield this.__log(`Iniciando processamento dos blocos - TOTAL ${iBlocoTotal}`);
                try {
                    for (var _d = true, DataListGtins_1 = __asyncValues(DataListGtins), DataListGtins_1_1; DataListGtins_1_1 = yield DataListGtins_1.next(), _a = DataListGtins_1_1.done, !_a; _d = true) {
                        _c = DataListGtins_1_1.value;
                        _d = false;
                        const item = _c;
                        let itemGtins = new tbprodutobluesoft_gtins_1.default();
                        itemGtins.prbg_cdbarra_pk = item.prbg_cdbarra_pk;
                        itemGtins.prb_cdprodutobluesoft = item.prb_cdprodutobluesoft;
                        itemGtins.prbg_embalagem = item.prbg_embalagem;
                        sqlInsert += yield itemGtins._Db_Pg_script('', false);
                        i++;
                        if (i >= imaxUpdate) {
                            yield myBase.myDataBase.pag.Execute(sqlInsert);
                            sqlInsert = "";
                            i = 0;
                            iBloco++;
                            yield this.__log(`Bloco de ${iBloco} / ${iBlocoTotal}`);
                        }
                    }
                }
                catch (e_2_1) { e_2 = { error: e_2_1 }; }
                finally {
                    try {
                        if (!_d && !_a && (_b = DataListGtins_1.return)) yield _b.call(DataListGtins_1);
                    }
                    finally { if (e_2) throw e_2.error; }
                }
                if (sqlInsert.length > 0) {
                    yield this.__log(`Último Bloco Processado`);
                    yield myBase.myDataBase.pag.Execute(sqlInsert);
                }
                yield this.__log(`Importação de GTINS Redshift finalizada`);
            }
            catch (e) {
                yield this.__Error(`ERRO durante a importação de GTINS Redshift`, e);
            }
            finally {
                yield this.__log(`Importação de GTINS Redshift finalizada`);
            }
        });
    }
    static __log(message) {
        return __awaiter(this, void 0, void 0, function* () {
            yield modelbase_1.clsTools.pagConsole(message, FLG_DEBUG_CONSOLE_LOG, false, FLG_DEBUG_FILE_CONSOLE_LOG, FLG_MODULO);
        });
    }
    static __Error(message, e) {
        return __awaiter(this, void 0, void 0, function* () {
            yield modelbase_1.clsTools.PagErrorException(FLG_MODULO, message, e, false, "ERROR importação de Produtos Bluesoft VIA API", FLG_DEBUG_FILE_CONSOLE_LOG);
        });
    }
}
exports.default = serviceProdutoBluesoftRedShiftImportar;
