import {Router } from 'express';

import serviceProdutoBluesoft from './service';
import batch_module_m0021 from '../batch';

const serviceProdutoBluesoftRouter = Router();


serviceProdutoBluesoftRouter.post('/importarprodutolist', async (req, res) => {
    try {

        const result = await serviceProdutoBluesoft.Importar.start(req.body);
        res.status(200).send({ result: true, message: 'Importação de produtos iniciada com sucesso' });
    } catch (error) {
        res.status(500).json({ error: 'Internal Server Error' });
    }
})

serviceProdutoBluesoftRouter.post('/importarproduto', async (req, res) => {
    try {
        
        const result = await serviceProdutoBluesoft.Importar.start(req.body);
        res.status(200).send(result);

    } catch (error) {
        res.status(500).json({ error: `Internal Server Error ${error}` });
    }
})

serviceProdutoBluesoftRouter.post('/processar-integracao-bluepag', async (req, res) => {
    try {

        const result = await serviceProdutoBluesoft.ProcessarImportacoes.start(req.body);
        res.status(200).send(result);

    } catch (error) {
        res.status(500).json({ error: `Internal Server Error ${error}` });
    }
})

serviceProdutoBluesoftRouter.post('/processar-inativacao-produto-base-bluesoft', async (req, res) => {
    try {

        const result = await serviceProdutoBluesoft.InativarNaBaseBlueSoft.start(req.query);
        res.status(200).send(result);

    } catch (error) {
        res.status(500).json({ error: `Internal Server Error ${error}` });
    }
})
serviceProdutoBluesoftRouter.post('/atualizacaodiaria-teste', async (req, res) => {
    try {

        const result = await serviceProdutoBluesoft.Importar.start({numeroDiasUltimaAlteracao: 5})
        res.status(200).send(result);

    } catch (error) {
        res.status(500).json({ error: `Internal Server Error ${error}` });
    }
})

serviceProdutoBluesoftRouter.post('/importarprodutoredshift', async (req, res) => {
    try {

        const result = await serviceProdutoBluesoft.ImportarRedShift.start(req.body);
        res.status(200).send(result);

    } catch (error) {
        res.status(500).json({ error: `Internal Server Error ${error}` });
    }
})

serviceProdutoBluesoftRouter.post('/batch-teste', async (req, res) => {
    try {


        let sis_batch_run_seq : string = req.body.sis_batch_run_seq || req.query.sis_batch_run_seq || '';

        if (!sis_batch_run_seq) {
            sis_batch_run_seq = `95102`
        }


        const result = await batch_module_m0021.start(Number(sis_batch_run_seq))
        res.status(200).send(result);

    } catch (error) {
        res.status(500).json({ error: `Internal Server Error ${error}` });
    }
})



export default serviceProdutoBluesoftRouter;