'use client'
const __SIS_AC_CD : number = 3810

import { useEffect, useState } from 'react';
import { useAuth } from "@/app/context/context";

/*Componentes*/
import HeaderMain from "@/app/components/divs/headerMain";


import { moduleforcavendaRoteiro } from '@/api/m0006_forcaVendaRoteiro/moduleforcavendaRoteiro';



let myModule: moduleforcavendaRoteiro;

export default function ForcaVendaOperacao() {
    
    
    /* USER */
    const { user } = useAuth();

    /* STATES SCREEN */
    const [ActionStatus, setActionStatus] = useState<number>(0);

    const [data_criacao_ini, setdata_criacao_ini] = useState<string>("");
    const [data_criacao_fim, setdata_criacao_fim] = useState<string>("");
    const [delata_complementos, setDeleta_Complementos] = useState<string>("0");




    const formatDateInput = (date: Date) => {
        const local = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
        return local.toISOString().slice(0, 10);
    };

    useEffect(() => {
        const initializeModule = async () => {
            const hoje = new Date();
            const cincoDiasAtras = new Date();  cincoDiasAtras.setDate(hoje.getDate() - 5);


            setdata_criacao_ini(formatDateInput(cincoDiasAtras));
            setdata_criacao_fim(formatDateInput(hoje));



            myModule = new moduleforcavendaRoteiro (user, __SIS_AC_CD);

        };

        initializeModule();
    }, []);

  


    const AtualizacaoFromBaseRedShift = async () => {
        try {
            setActionStatus(1);

            const response = await myModule.postAtualizarBaseFromRedShift({
                data_criacao_ini: data_criacao_ini,
                data_criacao_fim: data_criacao_fim,
                deleta_complementos: delata_complementos
            });
            setActionStatus(0);
        } catch (error) {
            console.error('Erro ao consultar serviços:', error);
            setActionStatus(0);
        }
    };

    const AtualizacaoPendente = async () => {
        try {
            setActionStatus(1);

            
            
            setActionStatus(0);
        } catch (error) {
            console.error('Erro ao consultar serviços:', error);
            setActionStatus(0);
        }
    };    


 
    return (
        <div className="min-h-screen bg-gray-50 p-6">
            <div className="max-w-7xl mx-auto">
                <HeaderMain tipo={"_PAGE"} ActionStatus={ActionStatus} header_title="TMS | Operações">
                    <div></div>

                </HeaderMain>

        <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-4">
            <div className="flex flex-col gap-4">
                
                <div className="flex justify-start">
                    <h2 className="text-base font-semibold text-gray-800">
                        Execução diária do Módulo de Faturamento Bluesoft (Processamento de Pendentes e Envio de E-mails)
                    </h2>
                </div>

                <div className="flex flex-col md:flex-row md:items-end gap-4">
                 

                   

                   <button
                        type="button"
                        className="inline-flex items-center justify-center gap-1 h-8 px-2.5 text-xs font-medium bg-green-600 hover:bg-green-700 text-white rounded-md shadow-sm transition disabled:opacity-70 disabled:cursor-not-allowed"
                        title="Atualizar Base Geral de Preços do Força de Venda"
                        onClick={AtualizacaoPendente}
                        disabled={ActionStatus === 1}
                    >
                        {ActionStatus === 1 ? (
                        <svg className="w-3.5 h-3.5 animate-spin" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="white" strokeWidth="4" />
                            <path className="opacity-75" fill="white" d="M4 12a8 8 0 018-8v8z" />
                        </svg>
                        ) : (
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                        </svg>
                        )}
                        Atualização Pendente Diária
                    </button>

                </div>
            </div>
        </div>                



        <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-4">
            <div className="flex flex-col gap-4">
                
                <div className="flex justify-start">
                    <h2 className="text-base font-semibold text-gray-800">
                        Importar dados Base Redshift (D-1)
                    </h2>
                </div>

                <div className="flex flex-col md:flex-row md:items-end gap-4">
                    <div className="flex flex-col min-w-[180px]">
                        <label htmlFor="dataInicial" className="text-sm font-medium text-gray-700 mb-1">
                            Data Inicial
                        </label>
                        <input
                            id="dataInicial"
                            name="dataInicial"
                            type="date"
                            value={data_criacao_ini}
                            onChange={(e) => setdata_criacao_ini(e.target.value)}
                            className="px-3 py-2 border border-gray-300 rounded shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500"
                        />
                    </div>

                    <div className="flex flex-col min-w-[180px]">
                        <label htmlFor="dataFinal" className="text-sm font-medium text-gray-700 mb-1">
                            Data Final
                        </label>
                        <input
                            id="dataFinal"
                            name="dataFinal"
                            type="date"
                            value={data_criacao_fim}
                            onChange={(e) => setdata_criacao_fim(e.target.value)}
                            className="px-3 py-2 border border-gray-300 rounded shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500"
                        />
                    </div>


                    <label className="inline-flex items-center gap-2 text-sm font-medium text-gray-700">
                    <input
                        type="checkbox"
                        className="h-4 w-4 rounded border-gray-300 text-green-600 focus:ring-green-500"
                        checked={delata_complementos === "1"}
                        onChange={(e) => setDeleta_Complementos(e.target.checked ? "1" : "0")}
                        />
                        Limpar base de "Complementos de Roteiros" do período.
                    </label>
                   <button
                        type="button"
                        className="inline-flex items-center justify-center gap-1 h-8 px-2.5 text-xs font-medium bg-green-600 hover:bg-green-700 text-white rounded-md shadow-sm transition disabled:opacity-70 disabled:cursor-not-allowed"
                        title="Atualizar Base Geral de Preços do Força de Venda"
                        onClick={AtualizacaoFromBaseRedShift}
                        disabled={ActionStatus === 1}
                    >
                        {ActionStatus === 1 ? (
                        <svg className="w-3.5 h-3.5 animate-spin" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="white" strokeWidth="4" />
                            <path className="opacity-75" fill="white" d="M4 12a8 8 0 018-8v8z" />
                        </svg>
                        ) : (
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                        </svg>
                        )}
                        Processar
                    </button>

                </div>
            </div>
        </div>









        </div>


    </div>

    );
}