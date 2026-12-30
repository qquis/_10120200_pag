"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class tbforca_venda_roteiro_item {
    constructor() {
        this.dtlog_insert = new Date();
        this.dtlog_update = null;
        this.roteiro_item_seq = 0;
        this.cdpessoabluesoft_cliente = 0;
        this.roteiro_cd = 0;
        this.roteiro_item_cd = 0;
        this.numeropedido = 0;
        this.df_nf_seq_blue = 0;
        this.roteiro_obs = null;
        this.roteiro_frete_percentual = null;
        this.roteiro_frete_valor = null;
        this.roteiro_tipo_calculo = null;
        this.roteiro_remunerar_nao_entregue = null;
        this.roteiro_ordem = null;
        this.roteiro_tipo_origem = null;
        this.roteiro_status_entrega = null;
        this.roteiro_obs_key = null;
        this.roteiro_obs_nao_entregue = null;
    }
    bidingBaseRedShift(item) {
        this.roteiro_item_seq = 0;
        this.cdpessoabluesoft_cliente = item.cdpessoabluesoft_cliente;
        this.roteiro_cd = item.roteiro_cd;
        this.roteiro_item_cd = item.roteiro_item_cd;
        this.numeropedido = item.numeropedido;
        this.df_nf_seq_blue = item.df_nf_seq_blue;
        this.roteiro_obs = item.roteiro_obs;
        this.roteiro_frete_percentual = item.roteiro_frete_percentual;
        this.roteiro_frete_valor = item.roteiro_frete_valor;
        this.roteiro_tipo_calculo = item.roteiro_tipo_calculo;
        this.roteiro_remunerar_nao_entregue = item.roteiro_remunerar_nao_entregue;
        this.roteiro_ordem = item.roteiro_ordem;
        this.roteiro_tipo_origem = item.roteiro_tipo_origem;
        this.roteiro_status_entrega = item.roteiro_status_entrega;
        this.roteiro_obs_key = item.roteiro_obs_key;
        this.roteiro_obs_nao_entregue = item.roteiro_obs_nao_entregue;
    }
}
exports.default = tbforca_venda_roteiro_item;
