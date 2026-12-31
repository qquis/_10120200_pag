'use client';

import { moduleforcavendaRoteiro } from '@/api/m0006_forcaVendaRoteiro/moduleforcavendaRoteiro';


import { FormEvent, useRef, useState } from 'react';
import { useAuth } from '@/app/context/context';
import HeaderMain from '@/app/components/divs/headerMain';
import ButtonPag from '@/app/components/Buttons/button';

import { Printer } from 'lucide-react';


export default function RoteiroList() {
    const __SIS_AC_CD = 3801;
    const { user } = useAuth();

    const [actionStatus, setActionStatus] = useState(0);
    
    const [lista, setLista] = useState<any[] | null>(null);
    const [erro, setErro] = useState('');

    const [roteiroSelecionado, setRoteiroSelecionado] = useState<number | null>(null);
    const [itens, setItens] = useState<any[] | null>(null);
    const [carregandoItens, setCarregandoItens] = useState(false);
    const [erroItens, setErroItens] = useState('');
    const [gerandoEtiquetas, setGerandoEtiquetas] = useState(false);
    const [erroEtiquetas, setErroEtiquetas] = useState('');

    /*filtros*/
    const [numeroRoteiro, setNumeroRoteiro] = useState('0');
    const [data_criacao_ini, setDataCriacaoIni] = useState(user.formatDateToStringYYYMMDD(new Date()));
    const [data_criacao_fim, setDataCriacaoFim] = useState(user.formatDateToStringYYYMMDD(new Date()));
    

    const requisicaoItens = useRef(0);

    const formatarData = (data: string | null) => {
        return data ? user.formatDateDDMMYYYY(data) : '-';
    };

    const limparItens = () => {
        requisicaoItens.current += 1;
        setRoteiroSelecionado(null);
        setItens(null);
        setCarregandoItens(false);
        setErroItens('');
    };

    const consultar = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        limparItens();


        // Validação do número do roteiro (opcional)
        let numero: number | null = null;
        if (numeroRoteiro.trim() !== '') {
            numero = Number(numeroRoteiro);
        }
        else { 
            numero = 0;
        }

        setErro('');
        setLista(null);
        setActionStatus(1);

        try {
            const modulo = new moduleforcavendaRoteiro(user, __SIS_AC_CD);
            
            // Monta o objeto de parâmetros dinamicamente
            const params: any = {
                data_criacao_ini: data_criacao_ini,
                data_criacao_fim: data_criacao_fim,
            };
            
            // Adiciona roteiro_cd apenas se foi informado
            if (numero !== null) {
                params.roteiro_cd = numero;
            }

            const response = await modulo.getRoteiro(params);

            if (!Array.isArray(response)) {
                throw new Error('A API retornou uma lista de roteiros inválida.');
            }

            setLista(response);
        } catch (error) {
            console.error('Erro ao consultar roteiro:', error);
            setErro('Não foi possível consultar o roteiro. Tente novamente.');
        } finally {
            setActionStatus(0);
        }
    };

    const carregarItens = async (roteiroCd: number) => {
        const requisicao = ++requisicaoItens.current;

        setRoteiroSelecionado(roteiroCd);
        setItens(null);
        setErroItens('');
        setCarregandoItens(true);

        try {
            const modulo = new moduleforcavendaRoteiro(user, __SIS_AC_CD);
            const response = await modulo.getRoteiroItem({
                roteiro_cd: roteiroCd,
            });

            if (!Array.isArray(response)) {
                throw new Error('A API retornou uma lista de itens inválida.');
            }

            if (requisicao === requisicaoItens.current) {
                setItens(response);
            }
        } catch (error) {
            if (requisicao === requisicaoItens.current) {
                console.error('Erro ao consultar itens do roteiro:', error);
                setErroItens('Não foi possível consultar os itens. Tente novamente.');
            }
        } finally {
            if (requisicao === requisicaoItens.current) {
                setCarregandoItens(false);
            }
        }
    };

    const imprimirEtiquetas = async (roteiroCd: number) => {
        setErroEtiquetas('');

        const janela = window.open('', '_blank');
        if (!janela) {
            setErroEtiquetas('Não foi possível abrir a impressão. Verifique o bloqueio de pop-ups.');
            return;
        }

        janela.document.title = `Etiquetas do roteiro ${roteiroCd}`;
        janela.document.body.textContent = 'Carregando etiquetas...';
        setGerandoEtiquetas(true);

        try {
            const modulo = new moduleforcavendaRoteiro(user, __SIS_AC_CD);
            const response = await modulo.getRoteiroItem({ roteiro_cd: roteiroCd });

            if (!Array.isArray(response)) {
                throw new Error('A API retornou uma lista de itens inválida.');
            }
            if (response.length === 0) {
                throw new Error('O roteiro não possui itens para impressão.');
            }
            if (response.some((item) => {
                const volume = Number(item?.volume);
                return !Number.isSafeInteger(volume) || volume <= 0;
            })) {
                throw new Error('Há itens sem uma quantidade de volumes válida.');
            }
            if (janela.closed) {
                throw new Error('A janela de impressão foi fechada.');
            }

            const documento = janela.document;
            const estilo = documento.createElement('style');
            estilo.textContent = `
                @page { size: 100mm 76mm; margin: 0; }
                * { box-sizing: border-box; }
                body { margin: 0; font-family: Arial, sans-serif; color: #000; }
                .etiqueta {
                    width: 100mm;
                    height: 76mm;
                    padding: 5mm;
                    display: flex;
                    flex-direction: column;
                    justify-content: center;
                    gap: 2mm;
                    font-size: 13pt;
                    overflow-wrap: anywhere;
                    break-after: page;
                    page-break-after: always;
                }
                .etiqueta:last-child { break-after: auto; page-break-after: auto; }
            `;
            documento.head.appendChild(estilo);
            documento.body.replaceChildren();

            response.forEach((item) => {
                const total = Number(item.volume);
                for (let volume = 1; volume <= total; volume += 1) {
                    const etiqueta = documento.createElement('div');
                    etiqueta.className = 'etiqueta';

                    const adicionarLinha = (titulo: string, valor: any) => {
                        const linha = documento.createElement('div');
                        const nome = documento.createElement('strong');
                        nome.textContent = `${titulo}: `;
                        linha.appendChild(nome);
                        linha.appendChild(documento.createTextNode(String(valor ?? '').trim() || '-'));
                        etiqueta.appendChild(linha);
                    };

                    adicionarLinha('Cliente', item.nome_razao);
                    adicionarLinha('UF', item.endereco_uf);
                    adicionarLinha('NF', item.df_nf_numero);
                    adicionarLinha('Pedido', item.numeropedidoexterno);
                    adicionarLinha('Volume', `${volume}/${total}`);
                    documento.body.appendChild(etiqueta);
                }
            });

            janela.focus();
            janela.print();
        } catch (error) {
            console.error('Erro ao gerar etiquetas:', error);
            if (!janela.closed) {
                janela.close();
            }
            setErroEtiquetas(
                error instanceof Error ? error.message : 'Não foi possível gerar as etiquetas.'
            );
        } finally {
            setGerandoEtiquetas(false);
        }
    };

    const imprimirEtiquetasPallete = async (roteiroCd: number) => {
        setErroEtiquetas('');

        const janela = window.open('', '_blank');
        if (!janela) {
            setErroEtiquetas('Não foi possível abrir a impressão. Verifique o bloqueio de pop-ups.');
            return;
        }

        janela.document.title = `Etiquetas Pallete do roteiro ${roteiroCd}`;
        janela.document.body.textContent = 'Carregando etiquetas...';
        setGerandoEtiquetas(true);

        try {
            const modulo = new moduleforcavendaRoteiro(user, __SIS_AC_CD);
            const response = await modulo.getRoteiroItem({ roteiro_cd: roteiroCd });

            if (!Array.isArray(response)) {
                throw new Error('A API retornou uma lista de itens inválida.');
            }
            if (response.length === 0) {
                throw new Error('O roteiro não possui itens para impressão.');
            }
            if (janela.closed) {
                throw new Error('A janela de impressão foi fechada.');
            }

            const documento = janela.document;
            const estilo = documento.createElement('style');
            estilo.textContent = `
                @page { size: A4 landscape; margin: 0; }
                * { box-sizing: border-box; }

                body {
                    margin: 0;
                    font-family: Arial, sans-serif;
                    color: #000;
                }

                .etiqueta-pallete {
                    width: 297mm;
                    height: 210mm;
                    padding: 10mm;
                    display: grid;
                    grid-template-rows: 10mm minmax(0, 1fr);
                    gap: 6mm;
                    break-after: page;
                    page-break-after: always;
                    break-inside: avoid;
                    page-break-inside: avoid;
                    overflow: hidden;
                }

                .etiqueta-pallete:last-child {
                    break-after: auto;
                    page-break-after: auto;
                }

                .pallete-header {
                    font-size: 25pt;
                    font-weight: bold;
                    text-decoration: underline;
                    text-align: center;
                    line-height: 10mm;
                }

                .pallete-box {
                    width: 100%;
                    min-height: 0;
                    border: 2px solid #000;
                    padding: 8mm;
                    display: grid;
                    grid-template-rows: 1.5fr 1fr 1fr 1fr;
                }

                .pallete-row {
                    min-height: 0;
                    display: grid;
                    grid-template-columns: 35% minmax(0, 1fr);
                    align-items: center;
                    gap: 8mm;
                    padding: 3mm 0;
                    border-bottom: 1px solid #000;
                    font-size: 25pt;
                    line-height: 1.15;
                }

                .pallete-row:last-child {
                    border-bottom: none;
                }

                .pallete-label {
                    font-weight: bold;
                }

                .pallete-value {
                    min-width: 0;
                    overflow-wrap: anywhere;
                }
            `;
            documento.head.appendChild(estilo);
            documento.body.replaceChildren();

            response.forEach((item, index) => {
                const etiqueta = documento.createElement('div');
                etiqueta.className = 'etiqueta-pallete';

                const header = documento.createElement('div');
                header.className = 'pallete-header';
                header.textContent = 'ETIQUETA PALLETE';
                etiqueta.appendChild(header);

                const box = documento.createElement('div');
                box.className = 'pallete-box';

                const adicionarLinha = (titulo: string, valor: any) => {
                    const linha = documento.createElement('div');
                    linha.className = 'pallete-row';
                    
                    const label = documento.createElement('div');
                    label.className = 'pallete-label';
                    label.textContent = titulo;
                    linha.appendChild(label);
                    
                    const value = documento.createElement('div');
                    value.className = 'pallete-value';
                    value.textContent = String(valor ?? '').trim() || '-';
                    linha.appendChild(value);
                    
                    box.appendChild(linha);
                };

                const loja = `${item.nome_razao?.trim() ?? ''} - CNPJ ${item.cpf_cnpj ?? ''} - UF ${item.endereco_uf ?? ''}`;
                const lojaNum = loja.includes('INTERLAGOS') ? '01' : '00';
                
                adicionarLinha('LOJA:', lojaNum + ' - ' + loja);
                adicionarLinha('NF:', item.df_nf_numero ?? '-');
                adicionarLinha('PEDIDO:', item.numeropedidoexterno ?? '-');
                adicionarLinha('PALETES:', `1/1`);

                etiqueta.appendChild(box);
                documento.body.appendChild(etiqueta);
            });

            janela.focus();
            janela.print();
        } catch (error) {
            console.error('Erro ao gerar etiquetas pallete:', error);
            if (!janela.closed) {
                janela.close();
            }
            setErroEtiquetas(
                error instanceof Error ? error.message : 'Não foi possível gerar as etiquetas pallete.'
            );
        } finally {
            setGerandoEtiquetas(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 p-6">
            <div className="max-w-7xl mx-auto">
                <HeaderMain
                    tipo="_PAGE"
                    ActionStatus={actionStatus}
                    header_title="Força de Venda | Roteiros"
                >
                    <ButtonPag
                        type="submit"
                        form="filtro-roteiro"
                        TypeButton="_BUTTON_HEADER"
                        label="Pesquisar"
                        TypeIcon="_PESQUISAR"
                        title="Pesquisar roteiro"
                        ActionStatus={actionStatus}
                    />
                </HeaderMain>

                <form
                    id="filtro-roteiro"
                    onSubmit={consultar}
                    className="bg-white rounded-lg shadow-md p-6 mb-6 border border-purple-100"
                >
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        <div>
                            <label
                                htmlFor="numero-roteiro"
                                className="block text-sm font-medium text-gray-700 mb-1"
                            >
                                Número do roteiro *
                            </label>
                            <input
                                id="numero-roteiro"
                                type="text"
                                inputMode="numeric"
                                required
                                disabled={actionStatus === 1}
                                value={numeroRoteiro}
                                onChange={(event) => {
                                    setNumeroRoteiro(event.target.value);
                                    setLista(null);
                                    setErro('');
                                    limparItens();
                                }}
                                placeholder="Informe o número do roteiro"
                                className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-transparent text-black text-right"
                            />
                        </div>
                        <div>
                            <label
                                htmlFor="data-criacao-ini"
                                className="block text-sm font-medium text-gray-700 mb-1"
                            >
                                Data de criação (Início)
                            </label>
                            <input
                                id="data-criacao-ini"
                                type="date"
                                disabled={actionStatus === 1}
                                value={data_criacao_ini}
                                onChange={(event) => {
                                    setDataCriacaoIni(event.target.value);
                                    setLista(null);
                                    setErro('');
                                    limparItens();
                                }}
                                className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-transparent text-black"
                            />
                        </div>
                        <div>
                            <label
                                htmlFor="data-criacao-fim"
                                className="block text-sm font-medium text-gray-700 mb-1"
                            >
                                Data de criação (Fim)
                            </label>
                            <input
                                id="data-criacao-fim"
                                type="date"
                                disabled={actionStatus === 1}
                                value={data_criacao_fim}
                                onChange={(event) => {
                                    setDataCriacaoFim(event.target.value);
                                    setLista(null);
                                    setErro('');
                                    limparItens();
                                }}
                                className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-transparent text-black"
                            />
                        </div>
                    </div>
                </form>

                {erro && (
                    <div
                        role="alert"
                        className="mb-6 rounded-md border border-red-200 bg-red-50 p-4 text-sm text-red-700"
                    >
                        {erro}
                    </div>
                )}

                {erroEtiquetas && (
                    <div
                        role="alert"
                        className="mb-6 rounded-md border border-red-200 bg-red-50 p-4 text-sm text-red-700"
                    >
                        {erroEtiquetas}
                    </div>
                )}

                {lista !== null && (
                    <>
                        <div className="bg-white rounded-lg shadow-md overflow-hidden border border-purple-100 md:block hidden">
                            <div className="max-h-[500px] overflow-auto">
                                <table className="w-max divide-y divide-gray-200">
                                    <thead className="bg-gray-100 sticky top-0 z-10">
                                        <tr>
                                            <th className="pl-3 pr-1 py-3 text-left text-sm font-medium text-purple-700 tracking-wider whitespace-nowrap">
                                                Número do roteiro
                                            </th>
                                            <th className="pl-1 pr-3 py-3 text-left text-xs font-medium text-purple-700 tracking-wider">
                                                Motorista
                                            </th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-purple-700 tracking-wider">
                                                Lançamento
                                            </th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-purple-700 tracking-wider">
                                                Previsão de entrega
                                            </th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-purple-700 tracking-wider">
                                                Saída
                                            </th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-purple-700 tracking-wider">
                                                Retorno
                                            </th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-purple-700 tracking-wider">
                                                Total de itens
                                            </th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-purple-700 tracking-wider">
                                                Total de complementos
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody className="bg-white divide-y divide-gray-200">
                                        {lista.length > 0 ? (
                                            lista.map((item, index) => (
                                                <tr
                                                    key={`${item.roteiro_cd}-${index}`}
                                                    className="hover:bg-gray-50"
                                                >
                                                    <td className="pl-3 pr-1 py-2 text-sm text-gray-700 whitespace-nowrap">
                                                        <button
                                                            type="button"
                                                            onClick={() => carregarItens(item.roteiro_cd)}
                                                            className="text-purple-700 underline hover:text-purple-900"
                                                            aria-label={`Consultar itens do roteiro ${item.roteiro_cd}`}
                                                        >
                                                            {item.roteiro_cd}
                                                        </button>
                                                        <button
                                                            type="button"
                                                            onClick={() => imprimirEtiquetas(item.roteiro_cd)}
                                                            disabled={gerandoEtiquetas}
                                                            className="ml-1 inline-flex items-center gap-1 rounded bg-purple-700 px-2 py-1 text-white hover:bg-purple-800 disabled:opacity-50"
                                                            aria-label={`Imprimir etiquetas do roteiro ${item.roteiro_cd}`}
                                                            title="Imprimir etiquetas"
                                                        >
                                                            <Printer size={16} aria-hidden="true" />
                                                            {gerandoEtiquetas && <span>Gerando...</span>}
                                                        </button>

                                                        <button
                                                            type="button"
                                                            onClick={() => imprimirEtiquetasPallete(item.roteiro_cd)}
                                                            disabled={gerandoEtiquetas}
                                                            className="ml-1 inline-flex items-center gap-1 rounded bg-purple-700 px-2 py-1 text-white hover:bg-purple-800 disabled:opacity-50"
                                                            aria-label={`Imprimir etiquetas do pallete do roteiro ${item.roteiro_cd}`}
                                                            title="Imprimir etiquetas Pallete"
                                                        >
                                                            <Printer size={16} aria-hidden="true" />
                                                            <span aria-hidden="true">P</span>
                                                            {gerandoEtiquetas && <span>Gerando...</span>}
                                                        </button>                                                        
                                                    </td>
                                                    <td className="pl-1 pr-3 py-2 text-xs text-gray-700 whitespace-nowrap">
                                                        {item.motorista_nome}
                                                    </td>
                                                    <td className="px-6 py-2 text-xs text-gray-700 whitespace-nowrap">
                                                        {formatarData(item.roteiro_data_lanc)}
                                                    </td>
                                                    <td className="px-6 py-2 text-xs text-gray-700 whitespace-nowrap">
                                                        {formatarData(item.roteiro_data_prev_entrega)}
                                                    </td>
                                                    <td className="px-6 py-2 text-xs text-gray-700 whitespace-nowrap">
                                                        {formatarData(item.roteiro_data_saida)}
                                                    </td>
                                                    <td className="px-6 py-2 text-xs text-gray-700 whitespace-nowrap">
                                                        {formatarData(item.roteiro_data_retorno)}
                                                    </td>
                                                    <td className="px-6 py-2 text-xs text-gray-700 whitespace-nowrap">
                                                        {item.total_item}
                                                    </td>
                                                    <td className="px-6 py-2 text-xs text-gray-700 whitespace-nowrap">
                                                        {item.total_complemento}
                                                    </td>
                                                </tr>
                                            ))
                                        ) : (
                                            <tr>
                                                <td
                                                    colSpan={5}
                                                    className="px-6 py-4 text-center text-sm text-gray-500"
                                                >
                                                    Nenhum registro encontrado.
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        <div className="md:hidden">
                            {lista.length > 0 ? (
                                lista.map((item, index) => (
                                    <div
                                        key={`${item.roteiro_cd}-${index}`}
                                        className="bg-white rounded-lg shadow p-4 mb-4 border border-purple-100 text-sm text-gray-700"
                                    >
                                        <div className="mb-2">
                                            <span className="font-semibold text-slate-500">
                                                Número do roteiro:
                                            </span>{' '}
                                            <button
                                                type="button"
                                                onClick={() => carregarItens(item.roteiro_cd)}
                                                className="text-purple-700 underline hover:text-purple-900"
                                                aria-label={`Consultar itens do roteiro ${item.roteiro_cd}`}
                                            >
                                                {item.roteiro_cd}
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => imprimirEtiquetas(item.roteiro_cd)}
                                                disabled={gerandoEtiquetas}
                                                className="ml-3 inline-flex items-center gap-1 rounded bg-purple-700 px-3 py-1 text-white hover:bg-purple-800 disabled:opacity-50"
                                                aria-label={`Imprimir etiquetas do roteiro ${item.roteiro_cd}`}
                                                title="Imprimir etiquetas"
                                            >
                                                <Printer size={16} aria-hidden="true" />
                                                {gerandoEtiquetas && <span>Gerando...</span>}
                                            </button>
                                        </div>
                                        <div className="mb-2">
                                            <span className="font-semibold text-slate-500">
                                                Lançamento:
                                            </span>{' '}
                                            {formatarData(item.roteiro_data_lanc)}
                                        </div>
                                        <div className="mb-2">
                                            <span className="font-semibold text-slate-500">
                                                Previsão de entrega:
                                            </span>{' '}
                                            {formatarData(item.roteiro_data_prev_entrega)}
                                        </div>
                                        <div className="mb-2">
                                            <span className="font-semibold text-slate-500">
                                                Saída:
                                            </span>{' '}
                                            {formatarData(item.roteiro_data_saida)}
                                        </div>
                                        <div>
                                            <span className="font-semibold text-slate-500">
                                                Retorno:
                                            </span>{' '}
                                            {formatarData(item.roteiro_data_retorno)}
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="px-6 py-4 text-center text-sm text-gray-500">
                                    Nenhum registro encontrado.
                                </div>
                            )}
                        </div>

                        <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
                            <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-purple-100 text-purple-800">
                                Total de registros: {lista.length}
                            </span>
                        </div>
                    </>
                )}

                {roteiroSelecionado !== null && (
                    <section className="mt-6 bg-white rounded-lg shadow-md border border-purple-100">
                        <h2 className="px-6 py-4 font-semibold text-gray-700">
                            Itens do roteiro {roteiroSelecionado}
                        </h2>

                        {carregandoItens && (
                            <p className="px-6 pb-4 text-sm text-gray-500">
                                Carregando itens...
                            </p>
                        )}

                        {erroItens && (
                            <p role="alert" className="px-6 pb-4 text-sm text-red-700">
                                {erroItens}
                            </p>
                        )}

                        {itens !== null && (
                            <>
                                <div className="max-h-[500px] overflow-auto">
                                    <table className="min-w-full divide-y divide-gray-200">
                                        <thead className="bg-gray-100 sticky top-0 z-10">
                                            <tr>
                                                <th className="px-4 py-3 text-left text-xs font-medium text-purple-700 whitespace-nowrap">Roteiro</th>
                                                <th className="px-4 py-3 text-left text-xs font-medium text-purple-700 whitespace-nowrap">UF</th>
                                                <th className="px-4 py-3 text-left text-xs font-medium text-purple-700 whitespace-nowrap">Pedido</th>
                                                <th className="px-4 py-3 text-left text-xs font-medium text-purple-700 whitespace-nowrap">Nota fiscal</th>
                                                <th className="px-4 py-3 text-left text-xs font-medium text-purple-700 whitespace-nowrap">Pedido cliente</th>
                                                <th className="px-4 py-3 text-left text-xs font-medium text-purple-700 whitespace-nowrap">Status entrega</th>
                                                <th className="px-4 py-3 text-left text-xs font-medium text-purple-700 whitespace-nowrap">Lançamento</th>
                                                <th className="px-4 py-3 text-left text-xs font-medium text-purple-700 whitespace-nowrap">Previsão entrega</th>
                                                <th className="px-4 py-3 text-left text-xs font-medium text-purple-700 whitespace-nowrap">Saída</th>
                                                <th className="px-4 py-3 text-left text-xs font-medium text-purple-700 whitespace-nowrap">Retorno</th>
                                                <th className="px-4 py-3 text-left text-xs font-medium text-purple-700 whitespace-nowrap">Volume</th>
                                            </tr>
                                        </thead>

                                        <tbody className="bg-white divide-y divide-gray-200">
                                            {itens.length === 0 ? (
                                                <tr>
                                                    <td
                                                        colSpan={14}
                                                        className="px-4 py-4 text-center text-sm text-gray-500"
                                                    >
                                                        Nenhum item encontrado.
                                                    </td>
                                                </tr>
                                            ) : (
                                                itens.map((item, index) => (
                                                    <tr
                                                        key={`${item.roteiro_cd}-${index}`}
                                                        className="hover:bg-gray-50"
                                                    >
                                                        <td className="px-4 py-2 text-xs text-gray-700 whitespace-nowrap">
                                                            <div>
                                                                Grupo econômico: {item.grupo_economico_descricao?.trim() || '-'}
                                                            </div>
                                                            <div>
                                                                Cliente: {item.nome_razao?.trim() || '-'}{' '}
                                                                CNPJ: {item.cpf_cnpj?.trim() || '-'}{' '}
                                                                Cod.: {item.cdpessoabluesoft ?? '-'}
                                                            </div>
                                                        </td>
                                                        <td className="px-4 py-2 text-xs text-gray-700 whitespace-nowrap">
                                                            {item.endereco_uf?.trim() || '-'}
                                                        </td>
                                                        <td className="px-4 py-2 text-xs text-gray-700 whitespace-nowrap">
                                                            {item.numeropedido ?? '-'}
                                                        </td>
                                                        <td className="px-4 py-2 text-xs text-gray-700 whitespace-nowrap">
                                                            {item.df_nf_numero ?? '-'}
                                                        </td>
                                                        <td className="px-4 py-2 text-xs text-gray-700 whitespace-nowrap">
                                                            {item.numeropedidoexterno ?? '-'}
                                                        </td>
                                                        <td className="px-4 py-2 text-xs text-gray-700 whitespace-nowrap">
                                                            {item.roteiro_status_entrega?.trim() || '-'}
                                                        </td>
                                                        <td className="px-4 py-2 text-xs text-gray-700 whitespace-nowrap">
                                                            {formatarData(item.roteiro_data_lanc)}
                                                        </td>
                                                        <td className="px-4 py-2 text-xs text-gray-700 whitespace-nowrap">
                                                            {formatarData(item.roteiro_data_prev_entrega)}
                                                        </td>
                                                        <td className="px-4 py-2 text-xs text-gray-700 whitespace-nowrap">
                                                            {formatarData(item.roteiro_data_saida)}
                                                        </td>
                                                        <td className="px-4 py-2 text-xs text-gray-700 whitespace-nowrap">
                                                            {formatarData(item.roteiro_data_retorno)}
                                                        </td>
                                                        <td className="px-4 py-2 text-xs text-gray-700 whitespace-nowrap">
                                                            {item.volume ?? '-'}
                                                        </td>
                                                    </tr>
                                                ))
                                            )}
                                        </tbody>
                                    </table>
                                </div>

                                <div className="px-6 py-4 bg-gray-50">
                                    <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-purple-100 text-purple-800">
                                        Total de itens: {itens.length}
                                    </span>
                                </div>
                            </>
                        )}
                    </section>
                )}
            </div>
        </div>
    );
}