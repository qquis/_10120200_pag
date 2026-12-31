"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class tbforca_venda_roteiro_compl {
    constructor() {
        this.roteiro_compl_seq = 0;
        this.roteiro_cd = 0;
        this.roteiro_compl_cd = 0;
        this.roteiro_compl_data = new Date();
        this.roteiro_compl_vl_adicional = 0;
        this.roteiro_compl_vl_desconto = 0;
        this.roteiro_compl_motivo = '';
        this.cdpessoabluesoft_usuario = 0;
    }
    bidingBaseRedShift(item) {
        var _a, _b, _c, _d, _e, _f, _g;
        if (item) {
            this.roteiro_compl_seq = (_a = item.roteiro_compl_seq) !== null && _a !== void 0 ? _a : 0;
            this.roteiro_cd = (_b = item.roteiro_cd) !== null && _b !== void 0 ? _b : 0;
            this.roteiro_compl_cd = (_c = item.roteiro_compl_cd) !== null && _c !== void 0 ? _c : 0;
            this.roteiro_compl_data = item.roteiro_compl_data ? new Date(item.roteiro_compl_data) : new Date();
            this.roteiro_compl_vl_adicional = (_d = item.roteiro_compl_vl_adicional) !== null && _d !== void 0 ? _d : 0;
            this.roteiro_compl_vl_desconto = (_e = item.roteiro_compl_vl_desconto) !== null && _e !== void 0 ? _e : 0;
            this.roteiro_compl_motivo = (_f = item.roteiro_compl_motivo) !== null && _f !== void 0 ? _f : '';
            this.cdpessoabluesoft_usuario = (_g = item.cdpessoabluesoft_usuario) !== null && _g !== void 0 ? _g : 0;
        }
    }
}
exports.default = tbforca_venda_roteiro_compl;
