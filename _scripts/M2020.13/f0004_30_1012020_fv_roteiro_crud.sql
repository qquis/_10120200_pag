-- FUNCTION: public.f0004_30_1011990_fv_roteiro_crud(character varying, integer, integer, integer, integer, character varying, date, date, timestamp without time zone, timestamp without time zone, integer, date)

-- DROP FUNCTION IF EXISTS public.f0004_30_1011990_fv_roteiro_crud(character varying, integer, integer, integer, integer, character varying, date, date, timestamp without time zone, timestamp without time zone, integer, date);

CREATE OR REPLACE FUNCTION public.f0004_30_1012020_fv_roteiro_crud(
	sqlcommand character varying,
	vroteiro_seq integer,
	vroteiro_cd integer,
	vveiculo_bluesoft_cd integer,
	vcdpessoabluesoft_motorista integer,
	vroteiro_descricao character varying,
	vroteiro_data_lanc date,
	vroteiro_data_prev_entrega date,
	vroteiro_data_saida timestamp without time zone,
	vroteiro_data_retorno timestamp without time zone,
	vroteiro_status integer,
	vroteiro_data_fechamento date)
    RETURNS void
    LANGUAGE 'plpgsql'
    COST 100
    VOLATILE PARALLEL UNSAFE
AS $BODY$
begin
		

				INSERT INTO tbforca_venda_roteiro
					(		roteiro_cd						
						,	veiculo_bluesoft_cd 			
						,	cdpessoabluesoft_motorista		
						,	roteiro_data_lanc				
						,	roteiro_data_prev_entrega		
						,	roteiro_data_saida				
						,	roteiro_data_retorno			
						,	roteiro_status	
					 	,   roteiro_data_fechamento
					)
				SELECT 		vroteiro_cd						
						,	vveiculo_bluesoft_cd 			
						,	vcdpessoabluesoft_motorista		
						,	vroteiro_data_lanc				
						,	vroteiro_data_prev_entrega		
						,	vroteiro_data_saida				
						,	vroteiro_data_retorno			
						,	vroteiro_status			
						,   vroteiro_data_fechamento
					WHERE NOT EXISTS (Select 1 from tbforca_venda_roteiro where roteiro_cd = vroteiro_cd)
					;



				UPDATE  tbforca_venda_roteiro
					SET 	veiculo_bluesoft_cd 		= vveiculo_bluesoft_cd 				
						,	cdpessoabluesoft_motorista	= vcdpessoabluesoft_motorista			
						,	roteiro_data_lanc			= vroteiro_data_lanc					
						,	roteiro_data_prev_entrega	= vroteiro_data_prev_entrega			
						,	roteiro_data_saida			= vroteiro_data_saida					
						,	roteiro_data_retorno		= vroteiro_data_retorno				
						,	roteiro_status				= vroteiro_status		
						,	roteiro_data_fechamento     = vroteiro_data_fechamento
						,	dtlog_update				= current_timestamp 
				WHERE 		roteiro_cd = vroteiro_cd
				;

end;
$BODY$;

