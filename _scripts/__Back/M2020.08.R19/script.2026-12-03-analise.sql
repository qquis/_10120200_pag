select * from tbintegracao_produto where integracao_status_cd = 2 and dtlog_update >= '2026-12-01 01:01:01'
select * from tbintegracao_status
select * from tbintegracao_tipo
select * from tbproduto_historico
SELECT * FROM TBSISTEMA_NUCLEO_PROCEDIMENTO WHERE SIS_NUCLEO_PRC_CD = 21

		update tbintegracao_produto a
		set    pr_cdproduto = b.pr_cdproduto
        from   tbprodutoembalagem b
        where  a.prb_cdprodutobluesoft = b.prb_cdprodutobluesoft
		and    a.pr_cdproduto <> b.pr_cdproduto


		select 	  i.pr_cdproduto
				, i.prb_cdprodutobluesoftunitario
				, i.prb_cdprodutobluesoft 
				, i.integracao_status_cd
				, i.integracao_tipo_cd 
				, t.integracao_tipo_descricao 
		from      tbintegracao_produto i
		left join  tbintegracao_tipo t on t.integracao_tipo_cd = i.integracao_tipo_cd
		left join tbproduto pr on pr.prb_cdprodutobluesoft = i.prb_cdprodutobluesoftunitario
		where     1 = 1
		and       i.pr_cdproduto <> pr.pr_cdproduto
		and       i.pr_cdproduto <> 0 

/*Excluir os registros que estao com o unitario pag divergente */
delete from tbintegracao_produto i
 using tbproduto pr
 where pr.prb_cdprodutobluesoft = i.prb_cdprodutobluesoftunitario
   and i.pr_cdproduto <> pr.pr_cdproduto
   and i.pr_cdproduto <> 0;


SELECT * 
FROM TBPRODUTO PR
WHERE PR.PRB_CDPRODUTOBLUESOFT NOT IN (SELECT PRB_CDPRODUTOBLUESOFT_PK FROM TBPRODUTOBLUESOFT WHERE PRB_CDPRODUTOBLUESOFT_PK = PRB_CDPRODUTOBLUESOFTUNITARIO)

select * from tbproduto


SELECT PR.PRB_CDPRODUTOBLUESOFT
    ,  PR.PR_CDPRODUTO
	,  EM.PR_CDPRODUTO AS PR_NEW 
	,  PX.PR_DESCRICAO 
FROM   TBPRECO PR
INNER JOIN TBPRODUTOEMBALAGEM EM ON EM.PRB_CDPRODUTOBLUESOFT = PR.PRB_CDPRODUTOBLUESOFT
INNER JOIN TBPRODUTO PX ON PX.PR_CDPRODUTO = EM.PR_CDPRODUTO 
WHERE 1= 1
AND   PR.PR_CDPRODUTO <> EM.PR_CDPRODUTO


SELECT * FROM TBPRODUTO WHERE PRB_CDPRODUTOBLUESOFT = 119144
SELECT * FROM TBPRODUTOBLUESOFT WHERE PRB_CDPRODUTOBLUESOFT_PK = 9829
SELECT * FROM TBPRODUTOBLUESOFT WHERE PRB_CDPRODUTOBLUESOFT_PK = 119144
SELECT * FROM TBPRODUTOEMBALAGEM WHERE PRB_CDPRODUTOBLUESOFT = 119144

select * from tbproduto where pr_cdproduto = 7453



					UPDATE tbpreco a
					set    pr_cdproduto = b.pr_cdproduto
			        from   tbprodutoembalagem b
			        where  a.prb_cdprodutobluesoft = b.prb_cdprodutobluesoft
					and    a.pr_cdproduto <> b.pr_cdproduto
					and a.pr_cdproduto > 0 
					;
