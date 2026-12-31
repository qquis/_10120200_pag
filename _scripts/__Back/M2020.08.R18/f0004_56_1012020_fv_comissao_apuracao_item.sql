-- FUNCTION: public.f0004_56_1011980_fv_comissao_apuracao_item(integer, integer, date, date)

-- DROP FUNCTION IF EXISTS public.f0004_56_1011980_fv_comissao_apuracao_item(integer, integer, date, date);

CREATE OR REPLACE FUNCTION public.f0004_56_1012020_fv_comissao_apuracao_item(
	vcompetencia integer,
	vcdparticipantevendedor integer,
	vdata_faturamento_ini date,
	vdata_faturamento_fim date)
    RETURNS TABLE(seqfaturamento bigint, datafaturamento date, df_nf_tipo integer, numeropedido integer, df_nf_numero integer, cdparticipantevendedor integer, nome_razao_vendedor character varying, cpf_cnpj character varying, nome_razao character varying, fv_tabelapreco_descricao character varying, statusfaturamentoitem integer, valortotalfaturamento numeric, percentual_comissao numeric, valorbase numeric) 
    LANGUAGE 'plpgsql'
    COST 100
    VOLATILE PARALLEL UNSAFE
    ROWS 1000

AS $BODY$
DECLARE SqlCommand text:= '';
BEGIN

			SqlCommand:= '
							select		f.seqfaturamento
									,	nf.df_data_emissao 
									,	nf.df_nf_tipo 
									,	o.numeropedido 
									,	o.numeronfe 
									,	f.cdparticipantevendedor
									,	pt.nome_razao 
									,	cl.cpf_cnpj 
									,	cl.nome_razao
									,	tb.fv_tabelapreco_descricao 
									,	cast(i.StatusFaturamentoItem as int)
									,	sum(i.ValorTotalFaturamento)
									,	cast(cm.percentual_comissao as numeric(13,4))
									,	sum(cast(i.ValorTotalFaturamento * (cm.percentual_comissao / 100) as numeric(13,2)))	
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
							and			f.DataFaturamento >= ' || '''' ||  vdata_faturamento_ini || '''' || '
							and			f.DataFaturamento <= ' || '''' ||  vdata_faturamento_fim || '''' || '
							and			f.StatusFaturamento = 1
							and			i.StatusFaturamentoItem in (1,3,4)
							and			f.op_cdoperacao = 1
							and			f.em_cdempresa = 1
							and			i.ValorTotalFaturamento <> 0 '
				;	

					if vcdparticipantevendedor <> 0 
					then 	
						SqlCommand:= SqlCommand || ' AND coalesce(f.cdparticipantevendedor ,0) = ' || cast(vcdparticipantevendedor as varchar(10));
					end if;					
	
					SqlCommand:= SqlCommand || ' 
							group by 	f.seqfaturamento
									,	f.datafaturamento 
									,	nf.df_data_emissao 
									,	nf.df_nf_tipo 
									,	o.numeropedido 
									,	o.numeronfe 
									,	f.cdparticipantevendedor
									,	pt.nome_razao 
									,	cl.cpf_cnpj 
									,	cl.nome_razao
									,	tb.fv_tabelapreco_descricao 
									,	i.StatusFaturamentoItem
									,	cm.percentual_comissao
							order by 			4,9'
					;
	

	

   RETURN QUERY 
   EXECUTE SqlCommand;
END;
$BODY$;

ALTER FUNCTION public.f0004_56_1011980_fv_comissao_apuracao_item(integer, integer, date, date)
    OWNER TO postgres;

