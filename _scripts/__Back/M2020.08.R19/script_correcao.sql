DROP TABLE CONFERENCIA_NOV

SELECT 		F.SEQFATURAMENTO
		,	F.CDPARTICIPANTECLIENTE
		,	F.CDPARTICIPANTEVENDEDOR 
		,	O.SEQFATURAMENTOORIGEM
		,	X.SEQFATURAMENTO AS C_SEQFATURAMENTO 
		,	X.SEQFATURAMENTOORIGEM AS C_SEQFATURAMENTOORIGEN 
		,	O.NUMEROPEDIDO
		,	F.DATAFATURAMENTO AS FAT_DATA
		,	X.DATAFATURAMENTO  AS CONT_DATA 
		,	X.DF_NF_SEQ_BLUE 
		,	SUM(I.VALORTOTALFATURAMENTO) AS VALOR 
INTO CONFERENCIA_NOV		
FROM 		TBFATURAMENTOITENS I 
INNER JOIN TBFATURAMENTOORIGEM O ON O.SEQFATURAMENTOORIGEM = I.SEQFATURAMENTOORIGEM
INNER JOIN TBFATURAMENTO F ON F.SEQFATURAMENTO = O.SEQFATURAMENTO 
INNER JOIN TBFATURAMENTO_CONTROLE X ON X.FATURAMENTO_CONTROLE_SEQ = F.FATURAMENTO_CONTROLE_SEQ

WHERE 1= 1
AND   F.DATAFATURAMENTO >= '2026-11-01'
AND   F.DATAFATURAMENTO <= '2026-11-30'
AND   F.OP_CDOPERACAO = 1
GROUP BY F.SEQFATURAMENTO
		,	F.CDPARTICIPANTECLIENTE
		,	F.CDPARTICIPANTEVENDEDOR 
		,	O.SEQFATURAMENTOORIGEM
		,	X.SEQFATURAMENTO
		,	X.SEQFATURAMENTOORIGEM
		,	O.NUMEROPEDIDO
		,	F.DATAFATURAMENTO
		,	X.DATAFATURAMENTO  
		,	X.DF_NF_SEQ_BLUE 		

SELECT 	V.*
	,	F.DF_NF_sEQ_BLUE
	,	F.DF_VALOR_TOTAL  
FROM 	CONFERENCIA_NOV	 V 
LEFT JOIN TBDOCUMENTOFISCAL F ON F.DF_NF_SEQ_BLUE = V.DF_NF_SEQ_BLUE 
WHERE V.VALOR <> F.DF_VALOR_TOTAL
AND   V.VALOR > 0 


select * from tbfaturamento_bluesoft where numeropedido = 542027
select * from tbfaturamento_controle where numeropedido = 542027 seqfaturamento = 9163596 oriegm 9934931
select * from tbfaturamento where faturamento_controle_Seq = 5578446
select * from tbfaturamentoorigem where faturamento_controle_Seq = 5578446


select * from tbparticipante_bluesoft where cdparticipante in (19355,9055280)









delete from tbfaturamento where seqfaturamento = 9163597;
delete from tbfaturamentoorigem where seqfaturamentoorigem = 9934932;
delete from tbfaturamentoitens where  seqfaturamentoorigem = 9934932;
delete from tbfaturamentoitensembalagem where seqfaturamentoorigem = 9934932;




delete from tbfaturamento where seqfaturamento = 9157032;
delete from tbfaturamentoorigem where seqfaturamentoorigem = 9928367;
delete from tbfaturamentoitens where  seqfaturamentoorigem = 9928367;
delete from tbfaturamentoitensembalagem where seqfaturamentoorigem = 9928367;
