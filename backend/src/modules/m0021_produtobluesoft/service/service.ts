import { clsBase, clsTools } from '../../../model/modelbase';

import serviceProdutoBluesoftApiImportar from './serviceProdutoBluesoftApiImportar';
import serviceProdutoBluesoftProcessarImportacoes from './serviceProdutoBluesoftProcessarImportacoes';
import serviceProdutoBluesoftInativar from './service.ProdutoBluesoft.Inativar';
import serviceProdutoBluesoftRedShiftImportar from './serviceProdutoBluesoftRedShiftImportar';
export default class serviceProdutoBluesoft  {
    static ProcessarImportacoes = serviceProdutoBluesoftProcessarImportacoes
    static Importar = serviceProdutoBluesoftApiImportar
    static ImportarRedShift = serviceProdutoBluesoftRedShiftImportar
    static InativarNaBaseBlueSoft = serviceProdutoBluesoftInativar

}