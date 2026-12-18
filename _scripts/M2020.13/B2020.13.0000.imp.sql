-- Active: 1773758617277@@127.0.0.1@5432@oxan@public@public

do $$
begin 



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