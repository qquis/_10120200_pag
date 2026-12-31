-- Active: 1773758617277@@127.0.0.1@5432@oxan@public@public

do $$
begin 
    if ( SELECT count(*)
        FROM information_schema.columns
        WHERE table_schema = 'public'
        AND table_name = 'tbforca_venda_roteiro_compl'
        and column_name = 'roteiro_compl_motivo'
        and character_maximum_length = 60
        ) > 0 then
        alter table tbforca_venda_roteiro_compl alter column roteiro_compl_motivo type varchar(120);
    end if;
end$$
;

/*
select * from pg_tables where tablename like '%menu%'
select * from tbsistema_acesso_modulomenu
select * from tbsistema_acesso_grupomenu where sis_ac_gmenu like 'Varejo (Vendas e Operações)'
select * from tbsistema_acesso_grupomenu where sis_ac_gmenu_cd = 3100
*/


        
        
        update tbsistema_acesso set sis_ac_href = '/pages/operacional/tms/roteiro' where sis_ac_cd = 3801;

		delete from tbsistema_acesso where sis_cd = 5 and sis_ac_cd = 3810;
		select public._local_acesso_web(5, 3810, 'TMS / Operações', 'm3810', 3800, '/pages/operacional/tms/operacao');	

        --select * from tbsistema_permissao where sis_ac_cd = 3810;
        insert into tbsistema_permissao (sis_cd, sis_fc_cd, sis_ac_cd, sis_ta_cd)
        select 5, 2, 3810, 1
        where not exists (select 1 from tbsistema_permissao where sis_cd = 5 and sis_ac_cd = 3810 and sis_ta_cd = 1);