select * from tbforca_venda_roteiro where dtlog_insert >= '2026-12-18'
select * from tbforca_venda_roteiro_item where roteiro_cd in (select roteiro_cd from tbforca_venda_roteiro where roteiro_data_lanc >= '2026-12-01')



SELECT * from tbgrupoeconomico where descricao like '%LEROY%'



select 		r.roteiro_cd
	,       r.roteiro_data_lanc
	,       r.roteiro_data_prev_entrega
	,       r.roteiro_data_saida
	,       r.roteiro_data_retorno 
from 		tbforca_venda_roteiro r
where       r.roteiro_data_lanc >= '2026-12-01'
and         r.roteiro_cd = 184883


select 		i.roteiro_cd 
	,		g.descricao as grupo_economico_descricao
	,		p.cdpessoabluesoft
	,		p.cpf_cnpj 
	,		p.nome_razao
	,		e.endereco_uf 
	,   	i.numeropedido
	,   	i.df_nf_seq_blue
	,   	i.roteiro_status_entrega 
	,       r.roteiro_data_lanc
	,       r.roteiro_data_prev_entrega
	,       r.roteiro_data_saida
	,       r.roteiro_data_retorno 
	,		f.df_nf_seq_blue 
	,		v.volume
from 		tbforca_venda_roteiro_item i
inner join 	tbforca_venda_roteiro r on r.roteiro_cd = i.roteiro_cd
left join   tbfaturamento_bluesoft f on f.df_nf_seq_blue = i.df_nf_seq_blue and f.op_cdoperacao = 1 and i.df_nf_seq_blue > 0 
left join   tbparticipante_bluesoft p on p.cdpessoabluesoft = f.cdpessoabluesoft_cliente
left join   tbgrupoeconomico g on g.cdgrupoeconomico = p.cdgrupoeconomico 
left join   tbparticipante_endereco e on e.cdparticipante = p.cdparticipante and e.endereco_tipo_cd = 1
left join   (select 	i.df_nf_seq_blue as df_nf_seq_blue
					,	sum( cast(i.df_nf_i_qtde / pr.pr_embalagemcompra_fator as numeric(13,0))) as volume 
				from tbdocumentofiscalitem i
				inner join tbproduto pr on pr.prb_cdprodutobluesoft = i.prb_cdprodutobluesoft
				group by i.df_nf_seq_blue
			) v on v.df_nf_seq_blue = i.df_nf_seq_blue 
where       r.roteiro_data_lanc >= '2026-12-01'
and         i.roteiro_status_entrega in ('EM_ABERTO')
and         i.roteiro_cd = 184883


select 	i.prb_cdprodutobluesoft 
	,   i.prb_cdprodutobluesoft_nf
	,	pr.pr_cdproduto
	,   i.df_nf_i_qtde
	,	pr.pr_embalagemestoque
	,   pr.pr_embalagemcompra 
	,   pr.pr_embalagemcompra_fator
	,	cast(i.df_nf_i_qtde / pr.pr_embalagemcompra_fator as numeric(13,0)) as volume 
from tbdocumentofiscalitem i
inner join tbproduto pr on pr.prb_cdprodutobluesoft = i.prb_cdprodutobluesoft
where i.df_nf_seq_blue = 1099588


select * from tbparticipante_endereco

select * from tbforca_venda_roteiro where roteiro_cd = 184883
select * from tbforca_venda_roteiro_item where roteiro_Cd = 184883
select * from tbdocumentofiscal limit 1
select * from tbfaturamento_bluesoft limit 10