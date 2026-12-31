-- FUNCTION: public.f0004_32_1011990_fv_roteiro_compl_crud(character varying, integer, integer, integer, date, numeric, numeric, character varying, integer)

-- DROP FUNCTION IF EXISTS public.f0004_32_1011990_fv_roteiro_compl_crud(character varying, integer, integer, integer, date, numeric, numeric, character varying, integer);

CREATE OR REPLACE FUNCTION public.f0004_32_1012020_fv_roteiro_compl_crud(
	sqlcommand character varying,
	vroteiro_compl_seq integer,
	vroteiro_cd integer,
	vroteiro_compl_cd integer,
	vroteiro_compl_data date,
	vroteiro_compl_vl_adicional numeric,
	vroteiro_compl_vl_desconto numeric,
	vroteiro_compl_motivo character varying,
	vcdpessoabluesoft_usuario integer)
    RETURNS void
    LANGUAGE 'plpgsql'
    COST 100
    VOLATILE PARALLEL UNSAFE
AS $BODY$
begin
		

				UPDATE  tbforca_venda_roteiro_compl
					SET 	roteiro_compl_data			= vroteiro_compl_data			
						,	roteiro_compl_vl_adicional	= vroteiro_compl_vl_adicional	
						,	roteiro_compl_vl_desconto	= vroteiro_compl_vl_desconto	
						,	roteiro_compl_motivo		= vroteiro_compl_motivo		
						,	cdpessoabluesoft_usuario	= vcdpessoabluesoft_usuario	
						,	dtlog_update				= current_timestamp 
				WHERE 		roteiro_compl_cd = vroteiro_compl_cd
				;
				INSERT INTO tbforca_venda_roteiro_compl
					(			roteiro_cd						
							,	roteiro_compl_cd 				
							,	roteiro_compl_data				
							,	roteiro_compl_vl_adicional		
							,	roteiro_compl_vl_desconto		
							,	roteiro_compl_motivo			
							,	cdpessoabluesoft_usuario		
					)
				SELECT 			vroteiro_cd						
							,	vroteiro_compl_cd 				
							,	vroteiro_compl_data				
							,	vroteiro_compl_vl_adicional		
							,	vroteiro_compl_vl_desconto		
							,	vroteiro_compl_motivo			
							,	vcdpessoabluesoft_usuario			
					WHERE NOT EXISTS (Select 1 from tbforca_venda_roteiro_compl where roteiro_compl_cd = vroteiro_compl_cd)
					;
end;
$BODY$;

