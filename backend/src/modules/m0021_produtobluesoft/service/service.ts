import { clsBase, clsTools } from '../../../model/modelbase';

import serviceProdutoBluesoftApiImportar from './serviceProdutoBluesoftApiImportar';
import serviceProdutoBluesoftProcessarImportacoes from './serviceProdutoBluesoftProcessarImportacoes';
import serviceProdutoBluesoftInativar from './service.ProdutoBluesoft.Inativar';
export default class serviceProdutoBluesoft  {
    static ProcessarImportacoes = serviceProdutoBluesoftProcessarImportacoes
    static Importar = serviceProdutoBluesoftApiImportar
    static InativarNaBaseBlueSoft = serviceProdutoBluesoftInativar

}