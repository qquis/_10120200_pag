-- FUNCTION: public.f0004_60_1012002_fv_comissao_consolidar(integer, integer, date, date)

-- DROP FUNCTION IF EXISTS public.f0004_60_1012002_fv_comissao_consolidar(integer, integer, date, date);

CREATE OR REPLACE FUNCTION public.f0004_60_1012020_fv_comissao_consolidar(
	vcompetencia integer,
	vcdparticipantevendedor integer,
	vdata_faturamento_ini date,
	vdata_faturamento_fim date)
    RETURNS void
    LANGUAGE 'plpgsql'
    COST 100
    VOLATILE PARALLEL UNSAFE
AS $BODY$
DECLARE SqlCommand text:= '';
BEGIN
	
	
	/* ADAPTAÇÃO TABELA ANTIGA */
	insert into tbforca_venda_comis_vendedor_info
	(		cdparticipantevendedor 
		,	cdparticipantevendedor_faturamento
	 	,	cdparticipantecontador
	 	,	fvc_vendedor_info_envia_mail 
	 	,	fvc_vendedor_info_email 
	)
	
	select  	v.cdparticipante
			,	v.vendedor_cdparticipante_pj 
			,	v.vendedor_cdparticipante_contador
			,	v.vendedor_fv_comis_mail 
			,	c.email_main 
	from 		tbparticipante_vendedor v
	inner join  tbparticipante c on c.cdparticipante = v.cdparticipante 
	where		1 = 1
	and  		v.CDPARTICIPANTE not in ( select cdparticipantevendedor from tbforca_venda_comis_vendedor_info )
	and			v.vendedor_status = 1
	;

	DELETE FROM tbforca_venda_comis_item WHERE fvc_competencia = vcompetencia; 
	DELETE FROM tbforca_venda_comis      WHERE fvc_competencia = vcompetencia; 
	

	insert into tbforca_venda_comis_item
	(
			dtlog_insert					
		,	dtlog_update					
		,	fvc_competencia 
		,	fvc_seq						
		,	fvc_it_data_lancamento	
		,	fvc_it_status_cd		
		,	cdparticipantevendedor			
		,	cdparticipantecliente			
		,	numeropedido 
		,	df_nf_seq_blue					
		,	fvc_valor_base			
		,	fvc_percentual			
		,	fvc_valor				
		,	seqfaturamento					
		,	seqfaturamentoorigem			
		,	statusfaturamento				
		,	statusfaturamentoitem			
	)

select	
			current_timestamp 
		,	current_timestamp 
		,	vcompetencia
		,	0 
		,	nf.df_data_emissao 
		,	100
		,	f.cdparticipantevendedor
		,	f.cdparticipantecliente
		,	o.numeropedido 
		,	nf.df_nf_seq_blue
		,	sum(i.ValorTotalFaturamento)		
		,	cast(cm.percentual_comissao as numeric(13,4))
		
		--,	sum(cast(i.ValorTotalFaturamento * (cm.percentual_comissao / 100) as numeric(13,2)))	
		,	cast(nf.df_valor_total * (cm.percentual_comissao / 100) * case when nf.df_entrada_saida = 'E' then -1 else 1 end as numeric(13,2)) ---> NOVO
		
		,	f.seqfaturamento
		,	o.seqfaturamentoorigem 
		,	f.statusfaturamento
		,	i.statusfaturamentoitem

		
From		TbFaturamentoItens				i
inner join	TbFaturamentoOrigem				o  on o.SeqFaturamentoOrigem = i.SeqFaturamentoOrigem 
inner join  TbFaturamento					f  on f.SeqFaturamento = o.SeqFaturamento 
left join   tbfaturamento_bluesoft			fv  on fv.numeropedido = o.numeropedido and fv.op_cdoperacao = 1 
left join   tbforca_venda_tabpreco      	tb on tb.fv_tabelapreco_cd = fv.tabelapreco_cd
left join   tbparticipante					pt  on pt.cdparticipante = f.cdparticipantevendedor 
left join   tbparticipante					cl  on cl.cdparticipante = f.cdparticipantecliente 
left join   tbforca_venda_comis_tabpreco	cm  on cm.fv_tabelapreco_cd = tb.fv_tabelapreco_cd 
left join   tbdocumentofiscal             	nf on nf.df_nf_numero = o.numeronfe and nf.df_nf_tipo IN( 27, 104 )
WHERE 		1 = 1
and			f.DataFaturamento >= vdata_faturamento_ini
and			f.DataFaturamento <= vdata_faturamento_fim
and			f.StatusFaturamento = 1
and			i.StatusFaturamentoItem in (1,3,4)
and			f.op_cdoperacao = 1
and			f.em_cdempresa = 1
and			i.ValorTotalFaturamento <> 0
group by 	nf.df_data_emissao 
		,	f.cdparticipantevendedor
		,	f.cdparticipantecliente
		,	o.numeropedido 
		,	nf.df_nf_seq_blue
		,	f.seqfaturamento
		,	o.seqfaturamentoorigem 
		,	f.statusfaturamento
		,	i.statusfaturamentoitem		
		,	cm.percentual_comissao
		,	nf.df_valor_total --> NOVO 		
		,	nf.df_entrada_saida 
;

--- NOVO ->> DEVOLUÇÃO DE CLIENTE DIRETA

insert into tbforca_venda_comis_item
	(
			dtlog_insert					
		,	dtlog_update					
		,	fvc_competencia 
		,	fvc_seq						
		,	fvc_it_data_lancamento	
		,	fvc_it_status_cd		
		,	cdparticipantevendedor			
		,	cdparticipantecliente			
		,	numeropedido 
		,	df_nf_seq_blue					
		,	fvc_valor_base			
		,	fvc_percentual			
		,	fvc_valor				
		,	seqfaturamento					
		,	seqfaturamentoorigem			
		,	statusfaturamento				
		,	statusfaturamentoitem			
	)

select 
			current_timestamp 
	,		current_timestamp 	
		,	vcompetencia
		,	0 
		,	nf.df_data_recebimento 
		,	100
		,	ve.cdparticipante
		,	pt.cdparticipante
		,	0
		,	nf.df_nf_seq_blue
		,	-1 * nf.df_valor_total
		,	case when coalesce(ge.johnson_cliente_top,0) = 1 then 2 else 3 end
		,	cast(-1 * nf.df_valor_total * case when coalesce(ge.johnson_cliente_top,0) = 1 then 0.02 else 0.03 end  as numeric(13,2)) 
		,	0
		,	0
		,	0
		,	0
from 		tbdocumentofiscal 		nf
inner join  tbpessoabluesoft  		ps on ps.cdpessoabluesoft = nf.cdpessoabluesoft 
inner join  tbparticipante    		pt on pt.cdpessoabluesoft = ps.cdpessoabluesoft
inner join  tbparticipante_bluesoft cb on cb.cdparticipante = pt.cdparticipante
INNER JOIN  tbgrupoeconomico 		ge on ge.cdgrupoeconomico = cb.cdgrupoeconomico
inner join  tbparticipante			vx on vx.cdpessoabluesoft = cb.cdpessoabluesoft_vendedor
inner join  tbparticipante_vendedor ve on ve.cdparticipante = vx.cdparticipante
inner join  ( 
				select  df_nf_numero
					,	DF_NF_TIPO
					,	cdpessoabluesoft
					,	max(df_nf_seq_blue) as df_nf_seq_blue
				from 	tbdocumentofiscal
				where   1 = 1
				  and   df_nf_tipo = 105
				group by df_nf_numero
					,	DF_NF_TIPO
					,	cdpessoabluesoft

			) mx on mx.df_nf_numero = nf.df_nf_numero 
				and mx.cdpessoabluesoft = nf.cdpessoabluesoft 
				and mx.df_nf_tipo = nf.df_nf_tipo 
				and nf.df_nf_seq_blue = mx.df_nf_seq_blue
where 		1 = 1
-- ALTERACAO EM 01/10/2026 
and         nf.df_manifestacao NOT IN( 4, 5)  
-- ALTERACAO EM 01/10/2026 
and			nf.df_nf_tipo = 105
and			nf.df_entrada_saida = 'E'
and			coalesce(nf.df_data_cancelamento,'1900-01-01') = '1900-01-01' -->> ATUALIZADO EM 03/09/2026
and			coalesce(nf.df_status_pag,0) not in(2,9) -->> ATUALIZADO EM 03/09/2026
and			nf.df_data_recebimento >= vdata_faturamento_ini
and			nf.df_data_recebimento <= vdata_faturamento_fim
-- ALTERACAO EM 01/10/2026 
and         not exists(		SELECT 1
							from 		tbforca_venda_comis_item a 
							inner join  tbforca_venda_comis 	 x on x.fvc_seq = a.fvc_seq 
							inner join 	tbdocumentofiscal 		 bb on bb.df_nf_seq_blue = a.df_nf_seq_blue 
							where	1 = 1
							AND     bb.df_nf_tipo = 105
							AND     bb.df_nf_numero = nf.df_nf_numero 
							AND		bb.cdpessoabluesoft = nf.cdpessoabluesoft 
							AND		bb.DF_NF_TIPO = nf.df_nf_tipo
							group by bb.df_nf_numero 
								,	bb.cdpessoabluesoft 
								,	bb.DF_NF_TIPO	
		)
--------------		
order by 	ve.cdparticipante 
		,	pt.cdparticipante 
		,	nf.df_data_emissao 
		
;

insert into tbforca_venda_comis
	(
			fvc_data_lancamento 			
		,	fvc_data_fechamento			
		,	fvc_data_periodo_ini			
		,	fvc_data_periodo_fim			
		,	fvc_competencia					
		,	cdparticipantevendedor					
		,	cdparticipantevendedor_faturamento		
		,	fvc_valor_faturamento		
		,	fvc_comissao_valor_base		
		,	fvc_comissao_valor_estorno	
		,	fvc_comissao_valor			

) 
select 		current_date
		,	current_date
		,	vdata_faturamento_ini
		,	vdata_faturamento_fim
		,	vcompetencia
		,	i.cdparticipantevendedor 
		,	coalesce(io.cdparticipantevendedor_faturamento, i.cdparticipantevendedor )
		,	sum(case when fvc_valor_base > 0 then fvc_valor_base else 0 end) as fvc_valor_faturamento
		,	sum(case when fvc_valor > 0 then fvc_valor else 0 end) as fvc_comissao_valor_base
		,	sum(case when fvc_valor < 0 then fvc_valor else 0 end) as fvc_comissao_valor_estorno
		,	0
from 		tbforca_venda_comis_item i
inner join  tbforca_venda_comis_vendedor_info io on io.cdparticipantevendedor = i.cdparticipantevendedor 
where 		1 = 1
and			i.fvc_competencia =vcompetencia
group by    i.cdparticipantevendedor 
		,	io.cdparticipantevendedor_faturamento 

;

UPDATE      tbforca_venda_comis A 
		SET fvc_fat_valor_pgto_premio = X.VL_PREMIO 
		
FROM ( 		
				select 		v.fv_meta_cdparticipantevendedor as cdparticipantevendedor 
						,	m.competencia_cd as competencia_cd 
						,	sum(fv_meta_resultado_valor) as VL_PREMIO 
				from 		tbforca_venda_meta_vendedor  v 
				inner join 	tbforca_venda_meta m on m.fv_meta_cd = v.fv_meta_cd 
				where		1 = 1
				and			m.fv_meta_cd = v.fv_meta_cd 
				group by    v.fv_meta_cdparticipantevendedor , m.competencia_cd 
	
	) X 
WHERE  X.cdparticipantevendedor = a.cdparticipantevendedor and x.competencia_cd = a.fvc_competencia 
and    a.fvc_competencia = vcompetencia

;
UPDATE tbforca_venda_comis 
set 	fvc_comissao_valor = fvc_comissao_valor_base + fvc_comissao_valor_estorno
	,	fvc_fat_valor_pgto_total = fvc_comissao_valor_base + fvc_comissao_valor_estorno + fvc_fat_valor_pgto_premio
where fvc_competencia = vcompetencia
;	

update 	tbforca_venda_comis_item x
set 	fvc_seq 				= 	a.fvc_seq 
from 	tbforca_venda_comis 		a
where	a.cdparticipantevendedor = x.cdparticipantevendedor
and		a.fvc_competencia = x.fvc_competencia
and     a.fvc_competencia = vcompetencia
;

END;
$BODY$;



