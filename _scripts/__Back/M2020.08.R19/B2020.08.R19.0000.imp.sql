-- Active: 1773758617277@@127.0.0.1@5432@oxan@public@public

do $$
begin 
    if ((select count(*)
        from    information_schema.tables 
        where   table_name = 'tbproduto_base'
    ) = 0) 
    then 
	    -- drop table tbproduto_base
		create table tbproduto_base (
				dtlog_insert timestamp default(current_timestamp)
			,   dtlog_update timestamp 
			,	pr_cdproduto int
            ,   pr_descricao varchar(60)
			,   pr_embalagemestoque character(2)
			,   pr_embalagemcompra character(2)
			,   pr_embalagemcompra_fator numeric(17,4)
			,   pr_cdbarra_principal character(14)
			,   prb_cdpessoabluesoft_fabricante int
			,   prb_vendaexterna boolean
			,   prb_cdsubgrupo int
			,	constraint pkproduto_base PRIMARY KEY (pr_cdproduto)
	
		);

    end if;

    if ((select count(*)
        from    information_schema.tables 
        where   table_name = 'tbproduto_base_historico'
    ) = 0) 
    then 
	    -- drop table tbproduto_base_historico
		create table tbproduto_base_historico (
				dtlog_insert timestamp default(current_timestamp)
			,   dtlog_update timestamp 			
			,	pr_cdproduto int
			,   prb_cdprodutobluesoft int
			,   excluido smallint
			,   data_exclusao timestamp
			,	constraint pkproduto_base_historico PRIMARY KEY (pr_cdproduto, prb_cdprodutobluesoft)
		);
    end if;


    if ((select count(*)
        from    information_schema.tables 
        where   table_name = 'tbprodutobluesoft_historico'
    ) = 0) 
    then 
		create table tbprodutobluesoft_historico (
				prb_cdprodutobluesoft_pk int
			,   prb_cdprodutobluesoftunitario int
			,	constraint pkprodutobluesoft_historico PRIMARY KEY (prb_cdprodutobluesoft_pk, prb_cdprodutobluesoftunitario)
		);
    end if;


end$$
;




UPDATE TBSISTEMA_NUCLEO_PROCEDIMENTO SET SIS_NUCLEO_PRC_REF = 'F0021_90' WHERE SIS_NUCLEO_PRC_CD = 21
;