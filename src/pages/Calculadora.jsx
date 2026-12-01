import React, { useState, useEffect } from 'react';
import {
  LayoutDashboard, Settings, BarChart3, PieChart,
  DollarSign, Sliders, GitCommit,
  AlertTriangle, ArrowRight
} from 'lucide-react';
import CalculadoraOEE from '../components/hub-industrial/CalculadoraOEE';
import SimuladorCapacidade from '../components/hub-industrial/SimuladorCapacidade';
import CalculadoraProdutividade from '../components/hub-industrial/CalculadoraProdutividade';
import SimuladorCustos from '../components/hub-industrial/SimuladorCustos';
import CalculadoraDimensionamento from '../components/hub-industrial/CalculadoraDimensionamento';
import SimuladorGargalos from '../components/hub-industrial/SimuladorGargalos';

const FERRAMENTAS = [
  { id: 'dashboard', nome: 'Painel de Controle', descricao: 'Visão geral executiva dos indicadores industriais', icone: LayoutDashboard },
  { id: 'oee', nome: 'Calculadora de OEE', descricao: 'Disponibilidade, performance e qualidade', icone: Settings },
  { id: 'capacidade', nome: 'Simulador de capacidade produtiva', descricao: 'Capacidade por turno, dia e mês', icone: BarChart3 },
  { id: 'produtividade', nome: 'Calculadora de produtividade', descricao: 'Produção por colaborador e hora', icone: PieChart },
  { id: 'custos', nome: 'Simulador de custos industriais', descricao: 'Custos fixos, variáveis e custo unitário', icone: DollarSign },
  { id: 'dimensionamento', nome: 'Calculadora de dimensionamento', descricao: 'Dimensionamento de recursos e capacidade', icone: Sliders },
  { id: 'gargalos', nome: 'Simulador de gargalos', descricao: 'Identificação de restrições produtivas', icone: GitCommit },
];

const DADOS_INICIAIS = {
  oee: {
    inputs: { tempoPlanejado: 480, tempoParada: 40, tempoCicloIdeal: 12, pecasTotais: 1950, pecasBoas: 1890 },
    resultado: { oee: 78.7, disponibilidade: 91.7, performance: 88.6, qualidade: 96.9, tempoOperacional: 440, refugos: 60 }
  },
  capacidade: {
    inputs: { turnosDia: 2, horasTurno: 8, diasMes: 22, tempoCicloSeg: 30, eficiencia: 85 },
    resultado: { porTurno: 480, porDia: 960, porMes: 21120 }
  },
  produtividade: {
    inputs: { colaboradores: 12, horasTrabalhadas: 8, totalProduzido: 1800 },
    resultado: { pph: 18.75, producaoPorOperador: 150, totalHomensHoras: 96 }
  },
  custos: {
    inputs: { custosFixos: 20000, custoVariavelUnitario: 15, volumeProducao: 3000 },
    resultado: { custoTotal: 65000, custoVariavelTotal: 45000, custoUnitario: 21.67 }
  },
  dimensionamento: {
    inputs: { demandaDesejada: 4000, tempoDisponivelHoras: 160, tempoCicloSeg: 80, oeeEsperado: 85 },
    resultado: { recursosNecessarios: 3, capacidadePorRecurso: 1440 }
  },
  gargalos: {
    inputs: {
      estacoes: [
        { nome: 'Corte', capacidade: 120 },
        { nome: 'Usinagem', capacidade: 75 },
        { nome: 'Montagem', capacidade: 150 },
        { nome: 'Embalagem', capacidade: 200 }
      ]
    },
    resultado: { gargalo: 'Usinagem', capacidadeGargalo: 75 }
  }
};

export default function Calculadora() {
  const [abaAtiva, setAbaAtiva] = useState('dashboard');

  const [historico, setHistorico] = useState(() => {
    try {
      const salvo = localStorage.getItem('hub_industrial_dados');
      return salvo ? JSON.parse(salvo) : DADOS_INICIAIS;
    } catch {
      return DADOS_INICIAIS;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('hub_industrial_dados', JSON.stringify(historico));
    } catch {
      // Ignora erro caso localStorage esteja bloqueado
    }
  }, [historico]);

  const atualizarModulo = (modulo, dados) => {
    setHistorico(prev => ({ ...prev, [modulo]: dados }));
  };

  const ferramentaAtual = FERRAMENTAS.find(f => f.id === abaAtiva);

  const oeeVal = historico.oee?.resultado?.oee ?? 78.7;
  const capDia = historico.capacidade?.resultado?.porDia ?? 960;
  const pphVal = historico.produtividade?.resultado?.pph ?? 18.75;
  const custoUnit = historico.custos?.resultado?.custoUnitario ?? 21.67;
  const recNec = historico.dimensionamento?.resultado?.recursosNecessarios ?? 3;
  const gargaloNome = historico.gargalos?.resultado?.gargalo ?? 'Usinagem';
  const estacoesLista = historico.gargalos?.inputs?.estacoes || DADOS_INICIAIS.gargalos.inputs.estacoes;

  return (
    <div className="min-h-[80vh] bg-slate-100 font-sans text-slate-800 pt-20 lg:pt-28 pb-14 px-4 sm:px-6 relative">

      {/* BARRA HORIZONTAL NO CELULAR */}
      <div className="w-full max-w-6xl mx-auto lg:hidden bg-white rounded-2xl border border-slate-200/80 shadow-sm px-3 py-2.5 mb-5 sticky top-16 z-30">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
          {FERRAMENTAS.map((item) => {
            const ativo = abaAtiva === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setAbaAtiva(item.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                  ativo
                    ? 'bg-slate-900 text-white shadow-xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {item.id === 'dashboard' ? 'Painel' : item.nome.replace(/^(Calculadora de |Simulador de )/i, '')}
              </button>
            );
          })}
        </div>
      </div>

      {/* BALÃO LATERAL ESQUERDO NO COMPUTADOR (FORA DO ALINHAMENTO CENTRAL, NA LATERAL ESQUERDA) */}
      <aside className="hidden xl:block fixed left-6 top-28 w-64 h-fit bg-white rounded-3xl border border-slate-200/80 shadow-sm p-3.5 z-20">
        <nav className="space-y-1.5">
          {FERRAMENTAS.map((item) => {
            const Icone = item.icone;
            const ativo = abaAtiva === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setAbaAtiva(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-medium transition-all text-left cursor-pointer ${
                  ativo
                    ? 'bg-slate-900 text-white shadow-sm'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <Icone size={18} className={ativo ? 'text-teal-400' : 'text-slate-400'} />
                <span className="truncate">{item.nome}</span>
              </button>
            );
          })}
        </nav>
      </aside>

      {/* MENU LATERAL EM TELAS MENORES QUE XL (QUANDO CABE AO LADO DO CONTEÚDO) */}
      <div className="hidden lg:block xl:hidden max-w-6xl mx-auto mb-6">
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-2 flex items-center gap-1.5 overflow-x-auto">
          {FERRAMENTAS.map((item) => {
            const Icone = item.icone;
            const ativo = abaAtiva === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setAbaAtiva(item.id)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-medium whitespace-nowrap transition-all cursor-pointer ${
                  ativo
                    ? 'bg-slate-900 text-white shadow-xs'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <Icone size={15} className={ativo ? 'text-teal-400' : 'text-slate-400'} />
                <span>{item.nome}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ÁREA PRINCIPAL ALINHADA COM O HEADER */}
      <div className="w-full max-w-6xl mx-auto min-h-[640px]">
        <div className="mb-6">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-800">{ferramentaAtual?.nome}</h2>
          <p className="text-xs sm:text-sm text-slate-500">{ferramentaAtual?.descricao}</p>
        </div>

        {/* ========================================================================= */}
        {/* PAINEL DE CONTROLE EXECUTIVO                                              */}
        {/* ========================================================================= */}
        {abaAtiva === 'dashboard' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-fr">

            {/* 1. CALCULADORA DE OEE */}
            <div onClick={() => setAbaAtiva('oee')} className="h-full bg-white rounded-3xl border border-slate-200/80 p-6 shadow-sm hover:shadow-md hover:border-teal-600 transition-all cursor-pointer group flex flex-col justify-between">
              <div>
                <div className="flex items-start gap-3 mb-3.5">
                  <div className="w-10 h-10 rounded-xl bg-slate-900 text-teal-400 flex items-center justify-center shrink-0"><Settings size={20} /></div>
                  <div>
                    <h3 className="font-bold text-xs text-slate-900 uppercase tracking-wide">CALCULADORA DE OEE</h3>
                    <p className="text-[11px] text-slate-500">Disponibilidade, performance e qualidade</p>
                  </div>
                </div>

                <div className="flex items-center gap-3.5 bg-slate-50 p-3 rounded-2xl border border-slate-100 h-[116px]">
                  <div className="relative w-16 h-16 flex items-center justify-center shrink-0">
                    <svg className="w-full h-full transform -rotate-90" viewBox="0 0 80 80">
                      <circle cx="40" cy="40" r="30" stroke="#e2e8f0" strokeWidth="6" fill="transparent" />
                      <circle cx="40" cy="40" r="30" stroke="#0f172a" strokeWidth="6" fill="transparent"
                        strokeDasharray={2 * Math.PI * 30}
                        strokeDashoffset={(2 * Math.PI * 30) - (oeeVal / 100) * (2 * Math.PI * 30)}
                        strokeLinecap="round" />
                    </svg>
                    <div className="absolute text-center">
                      <span className="text-[11px] font-extrabold text-slate-900 block leading-tight">{oeeVal}%</span>
                      <span className="text-[8px] font-bold text-slate-400 uppercase">OEE</span>
                    </div>
                  </div>

                  <div className="flex-1 space-y-1.5 text-[10px]">
                    <div>
                      <div className="flex justify-between font-bold text-slate-700"><span>Disponibilidade</span><span>{historico.oee?.resultado?.disponibilidade ?? 91.7}%</span></div>
                      <div className="w-full bg-slate-200 h-1.5 rounded-full mt-0.5"><div className="bg-slate-900 h-1.5 rounded-full" style={{ width: `${historico.oee?.resultado?.disponibilidade ?? 91.7}%` }}></div></div>
                    </div>
                    <div>
                      <div className="flex justify-between font-bold text-slate-700"><span>Performance</span><span>{historico.oee?.resultado?.performance ?? 88.6}%</span></div>
                      <div className="w-full bg-slate-200 h-1.5 rounded-full mt-0.5"><div className="bg-teal-600 h-1.5 rounded-full" style={{ width: `${historico.oee?.resultado?.performance ?? 88.6}%` }}></div></div>
                    </div>
                    <div>
                      <div className="flex justify-between font-bold text-slate-700"><span>Qualidade</span><span>{historico.oee?.resultado?.qualidade ?? 96.9}%</span></div>
                      <div className="w-full bg-slate-200 h-1.5 rounded-full mt-0.5"><div className="bg-teal-500 h-1.5 rounded-full" style={{ width: `${historico.oee?.resultado?.qualidade ?? 96.9}%` }}></div></div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-1 text-center bg-slate-100/70 p-2 rounded-xl text-[10px] text-slate-600 mt-3">
                  <div><b>{historico.oee?.inputs?.tempoPlanejado ?? 480}m</b><span className="block text-[8px] text-slate-400">Plan. Time</span></div>
                  <div className="border-x border-slate-200"><b>{historico.oee?.inputs?.tempoParada ?? 40}m</b><span className="block text-[8px] text-slate-400">Down Time</span></div>
                  <div><b>{historico.oee?.inputs?.tempoCicloIdeal ?? 12}s</b><span className="block text-[8px] text-slate-400">Ciclo Ideal</span></div>
                </div>
              </div>

              <div className="pt-3.5 mt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-teal-700 group-hover:text-teal-800">
                <span>Acessar calculadora</span><ArrowRight size={14} />
              </div>
            </div>

            {/* 2. SIMULADOR DE CAPACIDADE PRODUTIVA */}
            <div onClick={() => setAbaAtiva('capacidade')} className="h-full bg-white rounded-3xl border border-slate-200/80 p-6 shadow-sm hover:shadow-md hover:border-teal-600 transition-all cursor-pointer group flex flex-col justify-between">
              <div>
                <div className="flex items-start gap-3 mb-3.5">
                  <div className="w-10 h-10 rounded-xl bg-slate-900 text-teal-400 flex items-center justify-center shrink-0"><BarChart3 size={20} /></div>
                  <div>
                    <h3 className="font-bold text-xs text-slate-900 uppercase tracking-wide">SIMULADOR DE CAPACIDADE</h3>
                    <p className="text-[11px] text-slate-500">Capacidade por turno, dia e mês</p>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2 bg-slate-50 p-2.5 rounded-2xl border border-slate-100 text-center h-[116px] items-center">
                  <div className="bg-white p-2 rounded-xl border border-slate-200 h-full flex flex-col justify-between">
                    <span className="text-[9px] font-bold text-slate-400 block">TURNO</span>
                    <span className="text-xs font-extrabold text-slate-900">{historico.capacidade?.resultado?.porTurno ?? 480}</span>
                    <div className="w-full bg-slate-100 h-6 rounded-md flex items-end justify-center pb-0.5">
                      <div className="w-4 bg-slate-800 h-4 rounded-t"></div>
                    </div>
                  </div>
                  <div className="bg-white p-2 rounded-xl border border-slate-200 h-full flex flex-col justify-between">
                    <span className="text-[9px] font-bold text-slate-400 block">DIA</span>
                    <span className="text-xs font-extrabold text-teal-700">{capDia}</span>
                    <div className="w-full bg-slate-100 h-6 rounded-md flex items-end justify-center pb-0.5">
                      <div className="w-4 bg-teal-600 h-5 rounded-t"></div>
                    </div>
                  </div>
                  <div className="bg-white p-2 rounded-xl border border-slate-200 h-full flex flex-col justify-between">
                    <span className="text-[9px] font-bold text-slate-400 block">MÊS</span>
                    <span className="text-xs font-extrabold text-slate-900">{historico.capacidade?.resultado?.porMes ?? 21120}</span>
                    <div className="w-full bg-slate-100 h-6 rounded-md flex items-end justify-center pb-0.5">
                      <div className="w-4 bg-slate-900 h-6 rounded-t"></div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 text-center text-[10px] bg-slate-100/70 p-2 rounded-xl mt-3">
                  <div><span className="text-slate-400 block">Eficiência</span><b>{historico.capacidade?.inputs?.eficiencia ?? 85}%</b></div>
                  <div className="border-l border-slate-200"><span className="text-slate-400 block">Cap. Máxima</span><b className="text-teal-700">100%</b></div>
                </div>
              </div>

              <div className="pt-3.5 mt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-teal-700 group-hover:text-teal-800">
                <span>Acessar simulador</span><ArrowRight size={14} />
              </div>
            </div>

            {/* 3. CALCULADORA DE PRODUTIVIDADE */}
            <div onClick={() => setAbaAtiva('produtividade')} className="h-full bg-white rounded-3xl border border-slate-200/80 p-6 shadow-sm hover:shadow-md hover:border-teal-600 transition-all cursor-pointer group flex flex-col justify-between">
              <div>
                <div className="flex items-start gap-3 mb-3.5">
                  <div className="w-10 h-10 rounded-xl bg-slate-900 text-teal-400 flex items-center justify-center shrink-0"><PieChart size={20} /></div>
                  <div>
                    <h3 className="font-bold text-xs text-slate-900 uppercase tracking-wide">CALCULADORA DE PRODUTIVIDADE</h3>
                    <p className="text-[11px] text-slate-500">Produção por colaborador e hora</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 bg-slate-50 p-3 rounded-2xl border border-slate-100 text-center h-[116px] items-center">
                  <div>
                    <span className="text-[9px] text-slate-400 block uppercase font-bold">PPH (Produtividade)</span>
                    <span className="text-base font-extrabold text-teal-700">{pphVal}</span>
                    <span className="text-[8px] text-slate-500 block">peças / homem-hora</span>
                  </div>
                  <div className="border-l border-slate-200 pl-2">
                    <span className="text-[9px] text-slate-400 block uppercase font-bold">Por Operador</span>
                    <span className="text-base font-extrabold text-slate-900">{historico.produtividade?.resultado?.producaoPorOperador ?? 150}</span>
                    <span className="text-[8px] text-slate-500 block">unidades / colaborador</span>
                  </div>
                </div>

                <div className="flex items-center justify-between bg-slate-100/70 p-2 rounded-xl text-[10px] text-slate-600 mt-3">
                  <span>Colaboradores: <b>{historico.produtividade?.inputs?.colaboradores ?? 12}</b></span>
                  <span>Total Horas: <b>{historico.produtividade?.resultado?.totalHomensHoras ?? 96}h</b></span>
                </div>
              </div>

              <div className="pt-3.5 mt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-teal-700 group-hover:text-teal-800">
                <span>Acessar calculadora</span><ArrowRight size={14} />
              </div>
            </div>

            {/* 4. SIMULADOR DE CUSTOS INDUSTRIAIS */}
            <div onClick={() => setAbaAtiva('custos')} className="h-full bg-white rounded-3xl border border-slate-200/80 p-6 shadow-sm hover:shadow-md hover:border-teal-600 transition-all cursor-pointer group flex flex-col justify-between">
              <div>
                <div className="flex items-start gap-3 mb-3.5">
                  <div className="w-10 h-10 rounded-xl bg-slate-900 text-teal-400 flex items-center justify-center shrink-0"><DollarSign size={20} /></div>
                  <div>
                    <h3 className="font-bold text-xs text-slate-900 uppercase tracking-wide">SIMULADOR DE CUSTOS</h3>
                    <p className="text-[11px] text-slate-500">Breakdown de custos fixos, variáveis e unitários</p>
                  </div>
                </div>

                <div className="bg-slate-50 rounded-2xl border border-slate-100 overflow-hidden text-[10px]">
                  <div className="bg-slate-200/70 px-3 py-1.5 font-bold text-slate-700 grid grid-cols-3">
                    <span>Tipo</span><span>Total (R$)</span><span className="text-right">Unitário</span>
                  </div>
                  <div className="px-3 py-2 border-b border-slate-100 grid grid-cols-3 text-slate-600">
                    <span>Fixos</span><span>R$ {historico.custos?.inputs?.custosFixos?.toLocaleString() ?? '20.000'}</span><span className="text-right">-</span>
                  </div>
                  <div className="px-3 py-2 border-b border-slate-100 grid grid-cols-3 text-slate-600">
                    <span>Variáveis</span><span>R$ {(historico.custos?.inputs?.custoVariavelUnitario * historico.custos?.inputs?.volumeProducao)?.toLocaleString() ?? '45.000'}</span><span className="text-right">R$ {historico.custos?.inputs?.custoVariavelUnitario ?? 15}</span>
                  </div>
                  <div className="px-3 py-2 bg-teal-50 font-bold text-teal-900 grid grid-cols-3">
                    <span>Unitário Final</span><span>R$ {historico.custos?.resultado?.custoTotal?.toLocaleString() ?? '65.000'}</span><span className="text-right text-teal-700">R$ {custoUnit}</span>
                  </div>
                </div>
              </div>

              <div className="pt-3.5 mt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-teal-700 group-hover:text-teal-800">
                <span>Acessar simulador</span><ArrowRight size={14} />
              </div>
            </div>

            {/* 5. CALCULADORA DE DIMENSIONAMENTO */}
            <div onClick={() => setAbaAtiva('dimensionamento')} className="h-full bg-white rounded-3xl border border-slate-200/80 p-6 shadow-sm hover:shadow-md hover:border-teal-600 transition-all cursor-pointer group flex flex-col justify-between">
              <div>
                <div className="flex items-start gap-3 mb-3.5">
                  <div className="w-10 h-10 rounded-xl bg-slate-900 text-teal-400 flex items-center justify-center shrink-0"><Sliders size={20} /></div>
                  <div>
                    <h3 className="font-bold text-xs text-slate-900 uppercase tracking-wide">DIMENSIONAMENTO DE RECURSOS</h3>
                    <p className="text-[11px] text-slate-500">Recursos e capacidade para atender à demanda</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 bg-slate-50 p-3 rounded-2xl border border-slate-100 text-center h-[116px] items-center">
                  <div>
                    <span className="text-[9px] text-slate-400 block uppercase font-bold">Recursos Necessários</span>
                    <span className="text-xl font-extrabold text-teal-700">{recNec}</span>
                    <span className="text-[8px] text-slate-500 block">máquinas / operadores</span>
                  </div>
                  <div className="border-l border-slate-200 pl-2">
                    <span className="text-[9px] text-slate-400 block uppercase font-bold">Demanda Alvo</span>
                    <span className="text-xl font-extrabold text-slate-900">{historico.dimensionamento?.inputs?.demandaDesejada ?? 4000}</span>
                    <span className="text-[8px] text-slate-500 block">unidades no período</span>
                  </div>
                </div>

                <div className="bg-slate-100/70 p-2 rounded-xl text-[10px] text-slate-600 text-center mt-3">
                  Capacidade por recurso: <b>{historico.dimensionamento?.resultado?.capacidadePorRecurso ?? 1440} un</b>
                </div>
              </div>

              <div className="pt-3.5 mt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-teal-700 group-hover:text-teal-800">
                <span>Acessar dimensionamento</span><ArrowRight size={14} />
              </div>
            </div>

            {/* 6. SIMULADOR DE GARGALOS */}
            <div onClick={() => setAbaAtiva('gargalos')} className="h-full bg-white rounded-3xl border border-slate-200/80 p-6 shadow-sm hover:shadow-md hover:border-teal-600 transition-all cursor-pointer group flex flex-col justify-between">
              <div>
                <div className="flex items-start gap-3 mb-3.5">
                  <div className="w-10 h-10 rounded-xl bg-slate-900 text-teal-400 flex items-center justify-center shrink-0"><GitCommit size={20} /></div>
                  <div>
                    <h3 className="font-bold text-xs text-slate-900 uppercase tracking-wide">SIMULADOR DE GARGALOS</h3>
                    <p className="text-[11px] text-slate-500">Identificação de restrições produtivas na linha</p>
                  </div>
                </div>

                <div className="grid grid-cols-4 gap-1.5 text-center text-[9px] h-[116px] items-center">
                  {estacoesLista.map((est, idx) => {
                    const isGar = est.nome === gargaloNome;
                    return (
                      <div key={idx} className={`h-full flex flex-col justify-center p-1.5 rounded-xl border ${isGar ? 'bg-rose-50 border-rose-300 text-rose-800 font-bold' : 'bg-slate-50 border-slate-200 text-slate-700'}`}>
                        <span className="truncate">{est.nome}</span>
                        <span className="text-[10px] font-extrabold mt-0.5">{est.capacidade}</span>
                      </div>
                    );
                  })}
                </div>

                <div className="bg-rose-50 border border-rose-200 p-2 rounded-xl flex items-center gap-2 text-[10px] mt-3">
                  <AlertTriangle className="text-rose-600 shrink-0" size={14} />
                  <span className="text-slate-700 truncate">Restrição crítica em: <b>{gargaloNome}</b></span>
                </div>
              </div>

              <div className="pt-3.5 mt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-teal-700 group-hover:text-teal-800">
                <span>Acessar simulador</span><ArrowRight size={14} />
              </div>
            </div>

          </div>
        )}

        {/* RENDERIZAÇÃO DAS ABAS INDIVIDUAIS */}
        {abaAtiva === 'oee' && <CalculadoraOEE dadosSalvos={historico.oee} onSalvarDados={(d) => atualizarModulo('oee', d)} />}
        {abaAtiva === 'capacidade' && <SimuladorCapacidade dadosSalvos={historico.capacidade} onSalvarDados={(d) => atualizarModulo('capacidade', d)} />}
        {abaAtiva === 'produtividade' && <CalculadoraProdutividade dadosSalvos={historico.produtividade} onSalvarDados={(d) => atualizarModulo('produtividade', d)} />}
        {abaAtiva === 'custos' && <SimuladorCustos dadosSalvos={historico.custos} onSalvarDados={(d) => atualizarModulo('custos', d)} />}
        {abaAtiva === 'dimensionamento' && <CalculadoraDimensionamento dadosSalvos={historico.dimensionamento} onSalvarDados={(d) => atualizarModulo('dimensionamento', d)} />}
        {abaAtiva === 'gargalos' && <SimuladorGargalos dadosSalvos={historico.gargalos} onSalvarDados={(d) => atualizarModulo('gargalos', d)} />}

      </div>
    </div>
  );
}