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
const FLG_INFO = modelbase_1.clsTools.pagLogSet({ SISTEMA_NUCLEO_PRC_CD: 0,
    FLG_DEBUG_CONSOLE_LOG: true,
    FLG_MODULO: "M0071_INTERFACE - Report Interface Johnson MTRIX Cliente",
    FLG_DEBUG_FILE_CONSOLE_LOG: ``
});
class reportInterfaceJohnson_Mtrix_Cliente {
    static sql(parametro) {
        let sql = `
            
           
         WITH cliente_mov AS (
                SELECT cdparticipantecliente
                  FROM tbinterfacefaturamentoinfoitem
				  where datafaturamento >= current_date - 720
                 GROUP BY cdparticipantecliente
            )
SELECT 
    ROW_NUMBER() OVER (ORDER BY pa.nome_razao) as seqlinha,
    'D'
    || '57895328000130'
    || LPAD(COALESCE(a.cpf_cnpj, '57895328000130'), 18)
    || LPAD(LEFT(COALESCE(pa.nome_razao, 'CLIENTE OXAN'), 40), 40)
    || LPAD(LEFT(COALESCE(c.endereco_logradouro, 'AV. RIO DAS PEDRAS, 729'), 40), 40)
    || LPAD(LEFT(COALESCE(c.endereco_bairro, 'VILA FORMOSA'), 30), 30)
    || LPAD(
        SUBSTRING(
            LPAD(COALESCE(c.endereco_cep, '03453000')::TEXT, 8, '0'),
            1, 5
        ) || '-' || SUBSTRING(
            LPAD(COALESCE(c.endereco_cep, '03453000')::TEXT, 8, '0'),
            6, 3
        ),
        9
    )
    || LPAD(LEFT(COALESCE(c.endereco_municipio, 'SAO PAULO'), 30), 30)
    || LPAD(COALESCE(c.endereco_uf, 'SP'), 30)
    || LPAD(LEFT(cast(coalesce(pe.cdpessoabluesoft,2166) as varchar(10)), 20), 20)
    || LPAD('00' || CAST('027825200' AS CHAR(38)), 40)
    || LPAD(COALESCE(a.cpf_cnpj, '57895328000130'), 18)
    || LPAD(LEFT(COALESCE(c.endereco_bairro, ''), 10), 10)
    || LPAD('', 10)
    || LPAD(case when coalesce(g.johnson_cliente_top,0) = 0 then  '1000' else '2000' end, 10)
    || LPAD('', 6) as linha 


				FROM			tbparticipante				a
                    LEFT JOIN   tbparticipante_bluesoft     b   on b.cdparticipante = a.cdparticipante
                    LEFT JOIN   tbgrupoeconomico            g   on g.cdgrupoeconomico = b.cdgrupoeconomico
					LEFT JOIN   tbpessoabluesoft			pa  on pa.cdpessoabluesoft = a.cdpessoabluesoft
					LEFT JOIN	tbpessoabluesoft			pe  on pe.cdpessoabluesoft = pa.cdpessoabluesoft_vendedor
					LEFT JOIN 	tbparticipante				e	ON e.cdpessoabluesoft = pe.cdpessoabluesoft
					left join   tbparticipante_endereco		c	on c.cdparticipante = a.cdparticipante and c.endereco_tipo_cd = 1
					

					WHERE			1 = 1 
					AND	(		(coalesce(pa.cdgrupoeconomico,0) <> 0 and pa.bluesoftclientestatus = 1)
								or	a.cdparticipante in ( select cdparticipantecliente from	cliente_mov)
						)
		
	union

	SELECT			
		0 as seqlinha
	,	'HPDV10  33122466000119' as linha


    order by 1,2
		;
                    
                    `;
        return sql;
    }
    static get(parametro) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                let myBase = new modelbase_1.clsBase();
                let result = yield myBase.myDataBase.pag.DataGet(this.sql(parametro), true);
                return result;
            }
            catch (e) {
                yield modelbase_1.clsTools.PagErrorException(FLG_INFO.FLG_MODULO, "get", e, false, "", FLG_INFO.FLG_DEBUG_FILE_CONSOLE_LOG);
                throw new Error(`${e}`);
            }
        });
    }
}
exports.default = reportInterfaceJohnson_Mtrix_Cliente;
