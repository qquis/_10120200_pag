-- FUNCTION: public.f0004_51_1012002_fv_comissao_detalhe(integer, integer, integer)

-- DROP FUNCTION IF EXISTS public.f0004_51_1012002_fv_comissao_detalhe(integer, integer, integer);

CREATE OR REPLACE FUNCTION public.f0004_51_1012020_fv_comissao_detalhe(
	vcompetencia integer,
	vcdparticipantevendedor integer,
	vfvc_seq integer)
    RETURNS TABLE(fvc_seq integer, fvc_it_seq integer, fvc_it_data_lancamento date, cdparticipantecliente integer, descricao character varying, nome_razao character varying, cpf_cnpj character varying, df_nf_seq_blue integer, df_nf_numero integer, numeropedido integer, fv_tabelapreco_cd integer, fv_tabelapreco_descricao character varying, fvc_valor_base numeric, fvc_percentual numeric, fvc_valor numeric, seqfaturamentoorigem integer, statusfaturamento integer, statusfaturamento_descricao character varying) 
    LANGUAGE 'plpgsql'
    COST 100
    VOLATILE PARALLEL UNSAFE
    ROWS 1000

AS $BODY$
DECLARE SqlCommand text:= '';
BEGIN

SqlCommand:= '
			SELECT 		i.fvc_seq 
					,	i.fvc_it_seq
					,	i.fvc_it_data_lancamento 
					,	i.cdparticipantecliente
					,	gr.descricao 
					,	cl.nome_razao 
					,	cl.cpf_cnpj 
					,	i.df_nf_seq_blue
					,	nf.df_nf_numero 
					,	coalesce(i.numeropedido ,0)
					,	coalesce(pd.tabelapreco_cd ,0)
					,	coalesce(tb.fv_tabelapreco_descricao, ' || '''' || 'DEV. CLIENTE' || '''' || ')
					,	i.fvc_valor_base 
					,	i.fvc_percentual 
					,	i.fvc_valor
					,	cast(i.seqfaturamentoorigem as int)
					,	cast(i.statusfaturamento as int)
					,	cast(case i.statusfaturamentoitem
							when 1 then ' || '''' || 'Faturado' || '''' || '
							when 3 then ' || '''' || 'Recusado' || '''' || '
							when 4 then ' || '''' || 'Devolução' || '''' || '
							else ' || '''' || 'Outro' || '''' || '
						end as varchar(60))
			FROM 		tbforca_venda_comis_item	i
			left join   tbparticipante 				cl on cl.cdparticipante = i.cdparticipantecliente
			left join   tbgrupoeconomico 			gr on gr.cdgrupoeconomico = cl.cdgrupoeconomico 
			left join   tbdocumentofiscal 			nf on nf.df_nf_seq_blue = i.df_nf_seq_blue 
			left join   tbfaturamento_bluesoft 	pd on pd.numeropedido = i.numeropedido 
			left join   tbforca_venda_tabpreco 		tb on tb.fv_tabelapreco_cd = pd.tabelapreco_cd 
			WHERE 1 = 1
		'
	;
	if vcompetencia <> 0 
	then 	
		SqlCommand:= SqlCommand || ' AND coalesce(i.fvc_competencia ,0) = ' || cast(vcompetencia as varchar(10));
	end if;

	if vcdparticipantevendedor <> 0 
	then 	
		SqlCommand:= SqlCommand || ' AND coalesce(i.cdparticipantevendedor ,0) = ' || cast(vcdparticipantevendedor as varchar(10));
	end if;

	if vfvc_seq <> 0 
	then 	
		SqlCommand:= SqlCommand || ' AND coalesce(i.fvc_seq ,0) = ' || cast(vfvc_seq as varchar(10));
	end if;
	
	SqlCommand:= SqlCommand || ' ORDER BY i.fvc_it_data_lancamento  , cl.nome_razao  ';
	

   RETURN QUERY 
   EXECUTE SqlCommand;
END;
$BODY$;

ALTER FUNCTION public.f0004_51_1012002_fv_comissao_detalhe(integer, integer, integer)
    OWNER TO postgres;
