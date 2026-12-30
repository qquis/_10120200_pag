-- Active: 1773758617277@@127.0.0.1@5432@oxan@public@public

do $$
begin 

if ( SELECT count(*)
     FROM information_schema.columns
     WHERE table_schema = 'public'
       AND table_name = 'tbfaturamento_bluesoft_fv'
       AND column_name = 'numeropedidoexterno'
     ) = 0 then
    alter table tbfaturamento_bluesoft_fv add column numeropedidoexterno varchar(20);
end if;



end$$
;

/*
select * from pg_tables where tablename like '%menu%'
select * from tbsistema_acesso_modulomenu
select * from tbsistema_acesso_grupomenu where sis_ac_gmenu like 'Varejo (Vendas e Operações)'
select * from tbsistema_acesso_grupomenu where sis_ac_gmenu_cd = 3100
*/

update tbsistema_acesso_grupomenu set sis_ac_gmenu = 'Força de Vendas', sis_ac_modulo_menu_cd = 1000 where sis_ac_gmenu_cd = 3100;
update tbsistema_acesso_grupomenu set sis_ac_gmenu = 'Faturamento' where sis_ac_gmenu_cd = 3000;
update tbsistema_acesso_grupomenu set sis_ac_gmenu = 'Vendas' where sis_ac_gmenu_cd = 3200;
update tbsistema_acesso_grupomenu set sis_ac_gmenu = 'Varejo (Vendas e Operações)' where sis_ac_gmenu_cd = 3400;
update tbsistema_acesso_grupomenu set sis_ac_gmenu = 'Zanthus' where sis_ac_gmenu_cd = 1200;



--select * from tbsistema_acesso_grupomenu where sis_ac_modulo_menu_cd = 3000
--select * from tbsistema_acesso_grupomenu where sis_ac_gmenu_cd = 3800

        insert into tbsistema_acesso_grupomenu (sis_ac_gmenu_cd, sis_ac_gmenu, sis_ac_modulo_menu_cd)
        select 3800, 'TMS', 3000
        where not exists (select 1 from tbsistema_acesso_grupomenu where sis_ac_gmenu_cd = 3800)

;

		delete from tbsistema_acesso where sis_cd = 5 and sis_ac_cd = 3801;
		select public._local_acesso_web(5, 3801, 'Roteiro', 'm3801', 3800, '/pages/operacional/forcavendaroteiro/roteiro')
			;	