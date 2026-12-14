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
Object.defineProperty(exports, "__esModule", { value: true });
const modelbase_1 = require("../../../model/modelbase");
class reportProdutoBluesoftRedshift_Gtins {
    static sql(parametro) {
        let sql = ``;
        sql =
            `            select    i.barra_key                as prbg_cdbarra_pk
                                  , p.produto_key             as prb_cdprodutobluesoft
                                  , e.embalagem_key           as prbg_Embalagem
                                  , e.nome                    as prbg_EmbalagemDescricao
                                  , p.fator_estoque           as prbg_EmbalagemProdutoFator_Estoque
                                  , CASE WHEN len(i.barra_key) = 8  THEN 'EAN8'
                                         WHEN len(i.barra_key) = 13 THEN 'EAN13'
                                         WHEN len(i.barra_key) = 14 THEN 'DUN14'
                                    ELSE 'PLU' END           as prbg_tipo
                          from item i
                          left JOIN produto_d p on i.produto_key = p.produto_key
                          left JOIN embalagem e ON e.embalagem_key = p.embalagem_key
                          where p.produto_key > 0
                            and coalesce(i.barra_key, 0) != 0
                `;
        return sql;
    }
    static get(parametro) {
        return __awaiter(this, void 0, void 0, function* () {
            let result = {};
            try {
                let myBase = new modelbase_1.clsBase();
                result = yield myBase.myDataBase.redshift.DataGet(this.sql(parametro));
            }
            catch (e) {
                modelbase_1.clsTools.PagErrorException("reportProdutoBluesoftRedshift_Gtins", "get", e);
                throw new Error(`modules | ProdutoBluesoft | Error ${e}`);
            }
            finally {
                return result;
            }
        });
    }
}
exports.default = reportProdutoBluesoftRedshift_Gtins;
