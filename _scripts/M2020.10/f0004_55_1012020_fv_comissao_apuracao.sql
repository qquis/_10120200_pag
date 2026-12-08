-- FUNCTION: public.f0004_55_1011980_fv_comissao_apuracao(integer, integer, date, date)

-- DROP FUNCTION IF EXISTS public.f0004_55_1011980_fv_comissao_apuracao(integer, integer, date, date);

CREATE OR REPLACE FUNCTION public.f0004_55_1012020_fv_comissao_apuracao(
	vcompetencia integer,
	vcdparticipantevendedor integer,
	vdata_faturamento_ini date,
	vdata_faturamento_fim date)
    RETURNS TABLE(cdparticipantevendedor integer, nome character varying, valortotalfaturamento numeric, valorbase numeric) 
    LANGUAGE 'plpgsql'
    COST 100
    VOLATILE PARALLEL UNSAFE
    ROWS 1000

AS $BODY$
DECLARE SqlCommand text:= '';
BEGIN

			SqlCommand:= '
					select		f.cdparticipantevendedor
							,	pt.nome_razao 
							,	sum(i.ValorTotalFaturamento)
							,	sum(cast(i.ValorTotalFaturamento * (cm.percentual_comissao / 100) as numeric(13,2)))
					From		TbFaturamentoItens				i
					inner join	TbFaturamentoOrigem				o   on o.SeqFaturamentoOrigem = i.SeqFaturamentoOrigem 
					inner join  TbFaturamento					f   on f.SeqFaturamento = o.SeqFaturamento 
					left join   tbparticipante					pt  on pt.cdparticipante = f.cdparticipantevendedor 
					left join   tbfaturamento_bluesoft			fv  on fv.numeropedido = o.numeropedido and fv.op_cdoperacao = 1 
					left join   tbforca_venda_tabpreco      	tb  on tb.fv_tabelapreco_cd = fv.tabelapreco_cd
					left join   tbdocumentofiscal             	nf on nf.df_nf_numero = o.numeronfe and nf.df_nf_tipo IN( 27, 104 )
					-- left join   tbdocumentofiscal  				nf  on nf.df_nf_numero = o.numeronfe and nf.df_entrada_saida = ' || '''' || 'S' || '''' || ' and nf.em_cdempresabluesoft = 1
					left join   tbforca_venda_comis_tabpreco	cm  on cm.fv_tabelapreco_cd = tb.fv_tabelapreco_cd 
					where		1 = 1 
					and			f.DataFaturamento >= ' || '''' ||  vdata_faturamento_ini || '''' || '
					and			f.DataFaturamento <= ' || '''' ||  vdata_faturamento_fim || '''' || '
					and			f.StatusFaturamento = 1
					and			i.StatusFaturamentoItem in (1,3,4)
					and			f.op_cdoperacao = 1
					and			i.ValorTotalFaturamento <> 0 ';
					
	if vcdparticipantevendedor <> 0 
	then 	
		SqlCommand:= SqlCommand || ' AND coalesce(f.cdparticipantevendedor ,0) = ' || cast(vcdparticipantevendedor as varchar(10));
	end if;					
	
		SqlCommand:= SqlCommand || ' 		group by 	f.cdparticipantevendedor
											,	pt.nome_razao 
		'	;

	SqlCommand:= SqlCommand || ' ORDER BY pt.nome_razao ';
	

   RETURN QUERY 
   EXECUTE SqlCommand;
END;
$BODY$;

ALTER FUNCTION public.f0004_55_1011980_fv_comissao_apuracao(integer, integer, date, date)
    OWNER TO postgres;

