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
const modelbase_1 = require("../../../model/modelbase");
const api_1 = __importDefault(require("../../Apis/bluesoftApi/api"));
/*  VARIAVEIS DEFAULT --------------------------------------------------------------------------*/
const SISTEMA_NUCLEO_PRC_CD = 100700015;
const FLG_DEBUG_CONSOLE_LOG = false;
const FLG_MODULO = "M0021-PRODUTO | Service.ProdutoBluesoft.Inativar";
const FLG_DEBUG_FILE_CONSOLE_LOG = ``;
/*  ------------------------------------------------------------------------------------------- */
class serviceProdutoBluesoftInativar {
    static __log(message) {
        return __awaiter(this, void 0, void 0, function* () {
            yield modelbase_1.clsTools.pagConsole(`${FLG_MODULO} - ${message}`, FLG_DEBUG_CONSOLE_LOG, false, FLG_DEBUG_FILE_CONSOLE_LOG);
        });
    }
    static __error(message, error) {
        return __awaiter(this, void 0, void 0, function* () {
            yield modelbase_1.clsTools.PagErrorException(FLG_MODULO, message, error, false, ``, FLG_DEBUG_FILE_CONSOLE_LOG);
        });
    }
    static start(parametro) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                yield this.__log(`Parâmetro recebido: ${JSON.stringify(parametro)}`);
                if (!parametro || !parametro.prb_cdprodutobluesoft) {
                    yield this.__log(` Parâmetro 'prb_cdprodutobluesoft' é obrigatório`);
                    return;
                }
                yield this.inativar(parametro.prb_cdprodutobluesoft);
            }
            catch (error) {
                yield this.__error(`Erro ao iniciar inativação do produto Bluesoft`, error);
            }
        });
    }
    static inativar(prb_cdprodutobluesoft) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                let myclsBase = new modelbase_1.clsBase();
                let myApiBluesoft = new api_1.default();
                let result = yield myApiBluesoft.produto.getProduto(prb_cdprodutobluesoft);
                if (result.data.data) {
                    let dadosProduto = result.data.data[0];
                    // Montar o objeto para inativação
                    const objetoAtualizacao = {
                        status: "INATIVO"
                    };
                    const url = `/comercial/produtos/${prb_cdprodutobluesoft}`;
                    yield this.__log(`Inativando produto Bluesoft: ${prb_cdprodutobluesoft}`);
                    yield myclsBase.blueSoftApi.api_put(url, objetoAtualizacao);
                }
                else {
                    yield this.__log(`Produto Bluesoft não encontrado: ${prb_cdprodutobluesoft}`);
                }
            }
            catch (error) {
                yield this.__error(`Erro ao inativar produto Bluesoft`, error);
            }
        });
    }
}
exports.default = serviceProdutoBluesoftInativar;
