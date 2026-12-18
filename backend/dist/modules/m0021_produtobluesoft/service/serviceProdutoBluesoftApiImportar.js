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
const modelfc_figura_produto_1 = __importDefault(require("../../../modules/m0040_fiscal/model/modelfc_figura_produto"));
const api_1 = __importDefault(require("../../Apis/bluesoftApi/api"));
const service_SistemaLog_1 = __importDefault(require("../../m9020_sistema_log/service/service.SistemaLog"));
//import serviceProdutoBluesoftProcessarImportacoes from './serviceProdutoBluesoftProcessarImportacoes';
//import sistemaServiceProcedimento from 'src/modules/m9030_sistema_batch/service/serviceSistemaProcedimento';
/*  VARIAVEIS DEFAULT --------------------------------------------------------------------------*/
const SISTEMA_NUCLEO_PRC_CD = 210010;
const FLG_DEBUG_CONSOLE_LOG = true;
const FLG_MODULO = "M0021-ProdutoBluesoft | IMPORT PRODUTO BLUESOFT API";
const FLG_DEBUG_FILE_CONSOLE_LOG = `IMPORTACAO_PRODUTO_BLUESOFT`;
/*  ------------------------------------------------------------------------------------------- */
const moduleLog = 'M0021';
class serviceProdutoBluesoftApiImportar {
    static start(parametro) {
        return __awaiter(this, void 0, void 0, function* () {
            let result = { result: false, message: 'Processo realizado com sucesso' };
            let listaDeResultsApis = [];
            let listaDeProdutos = [];
            try {
                //1) LER PARAMETROS RECIBIDOS 
                let parametroSet = yield this.ParametrosSets(parametro);
                result = Object.assign(Object.assign({}, result), parametroSet);
                result.NumeroItensProcessados = 0;
                yield this.__log(`Parâmetros recebidos para importação: ${JSON.stringify(parametroSet)}`);
                //2) OBTER LISTA DE PRODUTOS A SEREM IMPORTADOS DA API
                listaDeResultsApis = yield this.ObterDadosDaApi(parametroSet);
                //3) MONTAR LISTA DE PRODUTOS
                if (!listaDeResultsApis || listaDeResultsApis.length === 0) {
                    yield this.__log('Nenhum produto encontrado na API para importação com os dados informados no parâmetro');
                    return result;
                }
                listaDeProdutos = yield this.MontarListaDeProdutos(listaDeResultsApis, parametroSet);
                //4) PROCESSAR LISTA DE PRODUTOS
                yield this.ProcessarListaDeProdutos(listaDeProdutos, parametroSet);
                result.NumeroItensProcessados = listaDeProdutos.length;
            }
            catch (e) {
                yield modelbase_1.clsTools.PagErrorException('M0021', 'serviceProdutoBluesoftImportar.start', e, false, JSON.stringify(parametro), FLG_DEBUG_FILE_CONSOLE_LOG);
                return { result: false, message: `Erro ao importar produto(s): ${e}` };
            }
            finally {
                return result;
            }
        });
    }
    static ParametrosSets(parametro) {
        return __awaiter(this, void 0, void 0, function* () {
            const produtoKey = parametro.produtoKey || 0;
            let ProcessarDadosFiscais = parametro.ProcessarDadosFiscais || 0;
            if (produtoKey != 0) {
                ProcessarDadosFiscais = 1;
            }
            let dadosParametros = {
                sis_batch_cd: parametro.sis_batch_cd || 0,
                produtoKey,
                numeroDiasUltimaAlteracao: parametro.numeroDiasUltimaAlteracao || 0,
                ProcessarDadosFiscais: ProcessarDadosFiscais
            };
            let ProcedimentoExecutadoHoje = yield service_SistemaLog_1.default.Registrar.LogNucleoProcedimentoUltimaExecucao(SISTEMA_NUCLEO_PRC_CD);
            if (ProcedimentoExecutadoHoje && ProcedimentoExecutadoHoje.ultimaExecucao) {
                if (ProcedimentoExecutadoHoje.executadoHoje) {
                    dadosParametros.UltimaAlteracao = ProcedimentoExecutadoHoje.ultimaExecucao || modelbase_1.clsTools._datemomentDatStrToDate("1900-01-01 01:01:01", "YYYY-MM-DD HH:mm:ss");
                    dadosParametros.executadoHoje = ProcedimentoExecutadoHoje.executadoHoje || false;
                }
                else {
                    dadosParametros.UltimaAlteracao = parametro.UltimaAlteracao || modelbase_1.clsTools._datemomentDatStrToDate("1900-01-01 01:01:01", "YYYY-MM-DD HH:mm:ss");
                    dadosParametros.executadoHoje = ProcedimentoExecutadoHoje.executadoHoje || false;
                }
            }
            return dadosParametros;
        });
    }
    static ObterDadosDaApi(parametro) {
        return __awaiter(this, void 0, void 0, function* () {
            let myBlueSoftApi = new api_1.default();
            let RESULT = [];
            try {
                /*Buscando produtos de acordo com o codigo informado */
                if (parametro.produtoKey && parametro.produtoKey > 0) {
                    yield this.__log(`Obtendo dados do produto com produtoKey ${parametro.produtoKey}`);
                    let myBlueSoftApi = new api_1.default();
                    let item = yield myBlueSoftApi.produto.getProduto(parametro.produtoKey);
                    if (item && item.data && item.data.data && item.data.data.length > 0) {
                        RESULT.push(item.data.data[0]);
                    }
                }
                /*Buscando Quando o código não é informado */
                if (!parametro.produtoKey || parametro.produtoKey === 0) {
                    /* Quando não for informado o código do produto, realiza a gravação de log de processamento de lista  */
                    yield service_SistemaLog_1.default.Registrar.registrarLogResumido(SISTEMA_NUCLEO_PRC_CD, `F0021_PROD_API`, `Atualização de Produtos via API`);
                    let resultListApi = {};
                    if (parametro.sis_batch_cd === 95102) {
                        /*BUscando o produto para atualização diária recorrente por hora */
                        yield this.__log(`Obtendo dados do produto com produtoKey - ATUALIZAÇÃO RECORRENTE BATCH CD 95102 _ DATA INFORMADA ${parametro.UltimaAlteracao}`);
                        resultListApi = yield myBlueSoftApi.produto.listPendenteHoje(parametro.UltimaAlteracao);
                    }
                    else {
                        /*BUscando produtos de outros tipos de batchs */
                        yield this.__log(`Obtendo dados do produto com produtoKey - ATUALIZAÇÃO RECORRENTE OUTROS BATCHS ( BATCH ${parametro.sis_batch_cd} )`);
                        if (parametro.numeroDiasUltimaAlteracao && parametro.numeroDiasUltimaAlteracao > 0) {
                            yield this.__log(`Código do Produto não informado, buscando produtos alterados nos últimos ${parametro.numeroDiasUltimaAlteracao} dias`);
                            resultListApi = yield myBlueSoftApi.produto.listalteracaoDX(parametro.numeroDiasUltimaAlteracao);
                        }
                        else {
                            yield this.__log(`Código do Produto não informado, buscando todos os produtos (parâmetro de número de dias não definido)`);
                            resultListApi = yield myBlueSoftApi.produto.listall();
                        }
                    }
                    if (resultListApi) {
                        RESULT.push(...resultListApi);
                    }
                }
            }
            catch (e) {
                yield this.__Error('(ObterDadosDaApi)', e);
            }
            finally {
                return RESULT;
            }
        });
    }
    static MontarListaDeProdutos(listProdutos, parametro) {
        return __awaiter(this, void 0, void 0, function* () {
            var _a, listProdutos_1, listProdutos_1_1;
            var _b, e_1, _c, _d;
            let result = [];
            try {
                for (_a = true, listProdutos_1 = __asyncValues(listProdutos); listProdutos_1_1 = yield listProdutos_1.next(), _b = listProdutos_1_1.done, !_b; _a = true) {
                    _d = listProdutos_1_1.value;
                    _a = false;
                    const item = _d;
                    let myitem = new modelProdutoBluesoft_1.default();
                    yield myitem.LerOsDadosDaAPI(item);
                    result.push(myitem);
                }
            }
            catch (e_1_1) { e_1 = { error: e_1_1 }; }
            finally {
                try {
                    if (!_a && !_b && (_c = listProdutos_1.return)) yield _c.call(listProdutos_1);
                }
                finally { if (e_1) throw e_1.error; }
            }
            return result;
        });
    }
    static ProcessarListaDeProdutos(listaDeProdutos, parametro) {
        return __awaiter(this, void 0, void 0, function* () {
            var _a, listaDeProdutos_1, listaDeProdutos_1_1;
            var _b, e_2, _c, _d;
            try {
                if (!listaDeProdutos || listaDeProdutos.length === 0) {
                    yield this.__log('Nenhum produto encontrado na API para importação com os dados informados no parâmetro');
                    return;
                }
                let myDataBase = new modelbase_1.clsBase();
                let iNumeroDeRegistroPorBloco = 100;
                let i = 0;
                let iBloco = 1;
                let iBlocoTotal = Math.round(listaDeProdutos.length / iNumeroDeRegistroPorBloco);
                if (listaDeProdutos.length < iNumeroDeRegistroPorBloco) {
                    iNumeroDeRegistroPorBloco = listaDeProdutos.length - 1;
                }
                this.__log(`Iniciando processamento de ${listaDeProdutos.length} produtos importados da API, em blocos de ${iNumeroDeRegistroPorBloco} produtos por vez`);
                let sql = ``;
                let listaProdutosProcessados = ``;
                try {
                    for (_a = true, listaDeProdutos_1 = __asyncValues(listaDeProdutos); listaDeProdutos_1_1 = yield listaDeProdutos_1.next(), _b = listaDeProdutos_1_1.done, !_b; _a = true) {
                        _d = listaDeProdutos_1_1.value;
                        _a = false;
                        const myitem = _d;
                        sql += yield myitem.sqlInserirDados_API(`DBINSERT_API`, parametro);
                        listaProdutosProcessados += myitem.prb_cdprodutobluesoft_pk + ", ";
                        if (parametro.ProcessarDadosFiscais && parametro.ProcessarDadosFiscais === 1) {
                            let mfiguraFiscal = new modelfc_figura_produto_1.default();
                            mfiguraFiscal.prb_cdprodutobluesoft = myitem.prb_cdprodutobluesoft_pk;
                            sql += yield mfiguraFiscal.getInsertScriptByProdutoBluesoft(myitem.prb_cdprodutobluesoft_pk);
                        }
                        if (i >= iNumeroDeRegistroPorBloco) {
                            yield this.__log(`Atualizando produtos importados Bloco de ${iBloco}/${iBlocoTotal} | (parâmetro ProcessarDadosFiscais: ${parametro.ProcessarDadosFiscais === 1 ? 'SIM' : 'NÃO'}) PRODUTOS: [${listaProdutosProcessados}]`);
                            yield myDataBase.myDataBase.pag.Execute(sql);
                            iBloco++;
                            i = 0;
                            sql = "";
                        }
                        i++;
                    }
                }
                catch (e_2_1) { e_2 = { error: e_2_1 }; }
                finally {
                    try {
                        if (!_a && !_b && (_c = listaDeProdutos_1.return)) yield _c.call(listaDeProdutos_1);
                    }
                    finally { if (e_2) throw e_2.error; }
                }
                if (sql.trim() != "") {
                    yield this.__log(`Atualizando produtos importados Bloco de ${iBloco}/${iBlocoTotal} | (parâmetro ProcessarDadosFiscais: ${parametro.ProcessarDadosFiscais === 1 ? 'SIM' : 'NÃO'}) PRODUTOS [${listaProdutosProcessados}]`);
                    yield myDataBase.myDataBase.pag.Execute(sql);
                }
            }
            catch (e) {
                yield this.__Error('(ProcessarListaDeProdutos)', e);
            }
            finally {
                yield this.__log(`Processamento finalizado, ${listaDeProdutos.length} produtos importados com sucesso`);
                return;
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
exports.default = serviceProdutoBluesoftApiImportar;
