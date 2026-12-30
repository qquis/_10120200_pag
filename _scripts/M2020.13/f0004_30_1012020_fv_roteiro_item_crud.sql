-- FUNCTION: public.f0004_31_1011990_fv_roteiro_item_crud(character varying, integer, integer, integer, integer, integer, integer, character varying, numeric, numeric, character, integer, integer, character, character, integer, character varying)

-- DROP FUNCTION IF EXISTS public.f0004_31_1011990_fv_roteiro_item_crud(character varying, integer, integer, integer, integer, integer, integer, character varying, numeric, numeric, character, integer, integer, character, character, integer, character varying);

CREATE OR REPLACE FUNCTION public.f0004_31_1012020_fv_roteiro_item_crud(
	sqlcommand character varying,
	vroteiro_item_seq integer,
	vcdpessoabluesoft_cliente integer,
	vroteiro_cd integer,
	vroteiro_item_cd integer,
	vnumeropedido integer,
	vdf_nf_seq_blue integer,
	vroteiro_obs character varying,
	vroteiro_frete_percentual numeric,
	vroteiro_frete_valor numeric,
	vroteiro_tipo_calculo character,
	vroteiro_remunerar_nao_entregue integer,
	vroteiro_ordem integer,
	vroteiro_tipo_origem character,
	vroteiro_status_entrega character,
	vroteiro_obs_key integer,
	vroteiro_obs_nao_entregue character varying)
    RETURNS void
    LANGUAGE 'plpgsql'
    COST 100
    VOLATILE PARALLEL UNSAFE
AS $BODY$
begin
		
	UPDATE  tbforca_venda_roteiro_item 				
		SET 		cdpessoabluesoft_cliente  		= vcdpessoabluesoft_cliente  							
				,	roteiro_cd						= vroteiro_cd								
				,	roteiro_item_cd 				= vroteiro_item_cd 						
				,	numeropedido 					= vnumeropedido 							
				,	df_nf_seq_blue 					= vdf_nf_seq_blue 						
				,	roteiro_obs						= vroteiro_obs							
				,	roteiro_frete_percentual		= vroteiro_frete_percentual				
				,	roteiro_frete_valor				= vroteiro_frete_valor					
				,	roteiro_tipo_calculo			= vroteiro_tipo_calculo					
				,	roteiro_remunerar_nao_entregue	= vroteiro_remunerar_nao_entregue			
				,	roteiro_ordem 					= vroteiro_ordem 							
				,	roteiro_tipo_origem 			= vroteiro_tipo_origem 					
				,	roteiro_status_entrega 			= vroteiro_status_entrega 				
				,	roteiro_obs_key 				= vroteiro_obs_key 						
				,	roteiro_obs_nao_entregue 		= vroteiro_obs_nao_entregue 
				,	dtlog_update					= current_timestamp 
	WHERE 		roteiro_cd   				= vroteiro_cd
		and     numeropedido 				= vnumeropedido 
		and     df_nf_seq_blue 				= vdf_nf_seq_blue 
		and     cdpessoabluesoft_cliente 	= vcdpessoabluesoft_cliente 
	;
	
	INSERT INTO tbforca_venda_roteiro_item
		(		cdpessoabluesoft_cliente  					
			,	roteiro_cd									
			,	roteiro_item_cd 							
			,	numeropedido 								
			,	df_nf_seq_blue 								
			,	roteiro_obs									
			,	roteiro_frete_percentual					
			,	roteiro_frete_valor							
			,	roteiro_tipo_calculo						
			,	roteiro_remunerar_nao_entregue				
			,	roteiro_ordem 								
			,	roteiro_tipo_origem 						
			,	roteiro_status_entrega 						
			,	roteiro_obs_key 							
			,	roteiro_obs_nao_entregue 					
		)
	SELECT 		vcdpessoabluesoft_cliente  					
			,	vroteiro_cd									
			,	vroteiro_item_cd 							
			,	vnumeropedido 								
			,	vdf_nf_seq_blue 								
			,	vroteiro_obs									
			,	vroteiro_frete_percentual					
			,	vroteiro_frete_valor							
			,	vroteiro_tipo_calculo						
			,	vroteiro_remunerar_nao_entregue				
			,	vroteiro_ordem 								
			,	vroteiro_tipo_origem 						
			,	vroteiro_status_entrega 						
			,	vroteiro_obs_key 							
			,	vroteiro_obs_nao_entregue 			
		WHERE NOT EXISTS (	Select 	1 
						  	from 	tbforca_venda_roteiro_item 
						  	where 	1 = 1 
						      and   roteiro_cd   				= vroteiro_cd
							  and   numeropedido 				= vnumeropedido 
							  and   df_nf_seq_blue 				= vdf_nf_seq_blue 
							  and   cdpessoabluesoft_cliente 	= vcdpessoabluesoft_cliente 
						 )
	;
end;
$BODY$;


