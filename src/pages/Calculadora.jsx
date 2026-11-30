import React, { useState, useEffect } from 'react';
import {
  LayoutDashboard, Settings, BarChart3, PieChart,
  DollarSign, Sliders, GitCommit, Bell, User, Factory,
  AlertTriangle, ArrowRight, Menu, X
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
  const [menuMobileAberto, setMenuMobileAberto] = useState(false);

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
    <div className="flex min-h-[80vh] bg-slate-100 font-sans text-slate-800 relative">

      {menuMobileAberto && (
        <div
          onClick={() => setMenuMobileAberto(false)}
          className="fixed inset-0 bg-slate-900/50 z-40 lg:hidden backdrop-blur-xs"
        />
      )}

      <aside className={`
        fixed inset-y-0 left-0 z-50 w-72 bg-white border-r border-slate-200 flex flex-col justify-between shadow-lg lg:shadow-sm
        transform transition-transform duration-300 ease-in-out
        ${menuMobileAberto ? 'translate-x-0' : '-translate-x-full'}
        lg:translate-x-0 lg:static
      `}>
        <div>
          <div className="h-20 flex items-center justify-between px-6 border-b border-slate-100">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-slate-900 flex items-center justify-center text-teal-400">
                <Factory size={24} />
              </div>
              <div>
                <span className="font-bold text-sm tracking-wider text-slate-900 block">ENGENHARIA</span>
                <span className="text-xs text-slate-500 font-medium">INDUSTRIAL HUB</span>
              </div>
            </div>
            <button
              onClick={() => setMenuMobileAberto(false)}
              className="lg:hidden p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100"
            >
              <X size={20} />
            </button>
          </div>

          <nav className="p-4 space-y-1.5 overflow-y-auto max-h-[calc(100vh-10rem)]">
            {FERRAMENTAS.map((item) => {
              const Icone = item.icone;
              const ativo = abaAtiva === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setAbaAtiva(item.id);
                    setMenuMobileAberto(false);
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all text-left cursor-pointer ${
                    ativo
                      ? 'bg-slate-900 text-white shadow-md'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  <Icone size={18} className={ativo ? 'text-teal-400' : 'text-slate-400'} />
                  <span className="truncate">{item.nome}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="p-4 border-t border-slate-100 text-xs text-slate-400 text-center">
          v1.0 • Hub Industrial
        </div>
      </aside>

      <div className="flex-1 flex flex-col w-full">

        <header className="h-20 bg-white border-b border-slate-200 flex items-center justify-between px-4 sm:px-8 shrink-0">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMenuMobileAberto(true)}
              className="lg:hidden p-2 text-slate-600 hover:text-slate-900 rounded-lg hover:bg-slate-100 cursor-pointer"
              aria-label="Abrir Menu"
            >
              <Menu size={24} />
            </button>
            <h1 className="text-base sm:text-xl font-bold tracking-wide text-slate-900 uppercase truncate">
              HUB DE ENGENHARIA INDUSTRIAL
            </h1>
          </div>

          <div className="flex items-center gap-2 sm:gap-4">
            <button className="p-2 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-100 hidden sm:block">
              <Bell size={20} />
            </button>
            <div className="flex items-center gap-3 pl-2 sm:pl-4 border-l border-slate-200">
              <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-teal-700 text-white flex items-center justify-center font-bold text-sm shrink-0">
                <User size={18} />
              </div>
              <div className="text-sm hidden md:block">
                <p className="font-semibold text-slate-700 leading-none">Engenheiro</p>
                <p className="text-xs text-slate-400 mt-1">Gestão de Produção</p>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-8">
          <div className="mb-6">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-800">{ferramentaAtual?.nome}</h2>
            <p className="text-xs sm:text-sm text-slate-500">{ferramentaAtual?.descricao}</p>
          </div>

          {abaAtiva === 'dashboard' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

              {/* 1. CALCULADORA DE OEE */}
              <div onClick={() => setAbaAtiva('oee')} className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm hover:shadow-md hover:border-teal-600 transition-all cursor-pointer group flex flex-col justify-between">
                <div>
                  <div className="flex items-start gap-3 mb-3">
                    <div className="w-10 h-10 rounded-lg bg-slate-900 text-teal-400 flex items-center justify-center shrink-0"><Settings size={20} /></div>
                    <div>
                      <h3 className="font-bold text-xs text-slate-900 uppercase tracking-wide">CALCULADORA DE OEE</h3>
                      <p className="text-[11px] text-slate-500">Disponibilidade, performance e qualidade</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 bg-slate-50 p-3 rounded-lg border border-slate-100 my-3">
                    <div className="relative w-20 h-20 flex items-center justify-center shrink-0">
                      <svg className="w-full h-full transform -rotate-90">
                        <circle cx="40" cy="40" r="30" stroke="#e2e8f0" strokeWidth="6" fill="transparent" />
                        <circle cx="40" cy="40" r="30" stroke="#0f172a" strokeWidth="6" fill="transparent"
                          strokeDasharray={2 * Math.PI * 30}
                          strokeDashoffset={(2 * Math.PI * 30) - (oeeVal / 100) * (2 * Math.PI * 30)}
                          strokeLinecap="round" />
                      </svg>
                      <div className="absolute text-center">
                        <span className="text-xs font-extrabold text-slate-900 block leading-tight">{oeeVal}%</span>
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

                  <div className="grid grid-cols-3 gap-1 text-center bg-slate-100/70 p-2 rounded text-[10px] text-slate-600">
                    <div><b>{historico.oee?.inputs?.tempoPlanejado ?? 480}m</b><span className="block text-[8px] text-slate-400">Plan. Time</span></div>
                    <div className="border-x border-slate-200"><b>{historico.oee?.inputs?.tempoParada ?? 40}m</b><span className="block text-[8px] text-slate-400">Down Time</span></div>
                    <div><b>{historico.oee?.inputs?.tempoCicloIdeal ?? 12}s</b><span className="block text-[8px] text-slate-400">Ciclo Ideal</span></div>
                  </div>
                </div>

                <div className="pt-3 mt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-teal-700 group-hover:text-teal-800">
                  <span>Acessar calculadora</span><ArrowRight size={14} />
                </div>
              </div>

              {/* 2. SIMULADOR DE CAPACIDADE PRODUTIVA */}
              <div onClick={() => setAbaAtiva('capacidade')} className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm hover:shadow-md hover:border-teal-600 transition-all cursor-pointer group flex flex-col justify-between">
                <div>
                  <div className="flex items-start gap-3 mb-3">
                    <div className="w-10 h-10 rounded-lg bg-slate-900 text-teal-400 flex items-center justify-center shrink-0"><BarChart3 size={20} /></div>
                    <div>
                      <h3 className="font-bold text-xs text-slate-900 uppercase tracking-wide">SIMULADOR DE CAPACIDADE</h3>
                      <p className="text-[11px] text-slate-500">Capacidade por turno, dia e mês</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2 my-3 bg-slate-50 p-2.5 rounded-lg border border-slate-100 text-center">
                    <div className="bg-white p-2 rounded border border-slate-200">
                      <span className="text-[9px] font-bold text-slate-400 block mb-1">TURNO</span>
                      <span className="text-xs font-extrabold text-slate-900">{historico.capacidade?.resultado?.porTurno ?? 480}</span>
                      <div className="w-full bg-slate-100 h-8 rounded mt-1 flex items-end justify-center pb-0.5">
                        <div className="w-4 bg-slate-800 h-6 rounded-t"></div>
                      </div>
                    </div>
                    <div className="bg-white p-2 rounded border border-slate-200">
                      <span className="text-[9px] font-bold text-slate-400 block mb-1">DIA</span>
                      <span className="text-xs font-extrabold text-teal-700">{capDia}</span>
                      <div className="w-full bg-slate-100 h-8 rounded mt-1 flex items-end justify-center pb-0.5">
                        <div className="w-4 bg-teal-600 h-7 rounded-t"></div>
                      </div>
                    </div>
                    <div className="bg-white p-2 rounded border border-slate-200">
                      <span className="text-[9px] font-bold text-slate-400 block mb-1">MÊS</span>
                      <span className="text-xs font-extrabold text-slate-900">{historico.capacidade?.resultado?.porMes ?? 21120}</span>
                      <div className="w-full bg-slate-100 h-8 rounded mt-1 flex items-end justify-center pb-0.5">
                        <div className="w-4 bg-slate-900 h-8 rounded-t"></div>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-center text-[10px] bg-slate-100/70 p-2 rounded">
                    <div><span className="text-slate-400 block">Eficiência</span><b>{historico.capacidade?.inputs?.eficiencia ?? 85}%</b></div>
                    <div className="border-l border-slate-200"><span className="text-slate-400 block">Cap. Máxima</span><b className="text-teal-700">100%</b></div>
                  </div>
                </div>

                <div className="pt-3 mt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-teal-700 group-hover:text-teal-800">
                  <span>Acessar simulador</span><ArrowRight size={14} />
                </div>
              </div>

              {/* 3. CALCULADORA DE PRODUTIVIDADE */}
              <div onClick={() => setAbaAtiva('produtividade')} className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm hover:shadow-md hover:border-teal-600 transition-all cursor-pointer group flex flex-col justify-between">
                <div>
                  <div className="flex items-start gap-3 mb-3">
                    <div className="w-10 h-10 rounded-lg bg-slate-900 text-teal-400 flex items-center justify-center shrink-0"><PieChart size={20} /></div>
                    <div>
                      <h3 className="font-bold text-xs text-slate-900 uppercase tracking-wide">CALCULADORA DE PRODUTIVIDADE</h3>
                      <p className="text-[11px] text-slate-500">Produção por colaborador e hora</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 my-3 bg-slate-50 p-3 rounded-lg border border-slate-100 text-center">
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

                  <div className="flex items-center justify-between bg-slate-100/70 p-2 rounded text-[10px] text-slate-600">
                    <span>Colaboradores: <b>{historico.produtividade?.inputs?.colaboradores ?? 12}</b></span>
                    <span>Total Horas: <b>{historico.produtividade?.resultado?.totalHomensHoras ?? 96}h</b></span>
                  </div>
                </div>

                <div className="pt-3 mt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-teal-700 group-hover:text-teal-800">
                  <span>Acessar calculadora</span><ArrowRight size={14} />
                </div>
              </div>

              {/* 4. SIMULADOR DE CUSTOS INDUSTRIAIS */}
              <div onClick={() => setAbaAtiva('custos')} className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm hover:shadow-md hover:border-teal-600 transition-all cursor-pointer group flex flex-col justify-between">
                <div>
                  <div className="flex items-start gap-3 mb-3">
                    <div className="w-10 h-10 rounded-lg bg-slate-900 text-teal-400 flex items-center justify-center shrink-0"><DollarSign size={20} /></div>
                    <div>
                      <h3 className="font-bold text-xs text-slate-900 uppercase tracking-wide">SIMULADOR DE CUSTOS</h3>
                      <p className="text-[11px] text-slate-500">Breakdown de custos fixos, variáveis e unitários</p>
                    </div>
                  </div>

                  <div className="my-3 bg-slate-50 rounded-lg border border-slate-100 overflow-hidden text-[10px]">
                    <div className="bg-slate-200/70 px-3 py-1 font-bold text-slate-700 grid grid-cols-3">
                      <span>Tipo</span><span>Total (R$)</span><span className="text-right">Unitário</span>
                    </div>
                    <div className="px-3 py-1.5 border-b border-slate-100 grid grid-cols-3 text-slate-600">
                      <span>Fixos</span><span>R$ {historico.custos?.inputs?.custosFixos?.toLocaleString() ?? '20.000'}</span><span className="text-right">-</span>
                    </div>
                    <div className="px-3 py-1.5 border-b border-slate-100 grid grid-cols-3 text-slate-600">
                      <span>Variáveis</span><span>R$ {(historico.custos?.inputs?.custoVariavelUnitario * historico.custos?.inputs?.volumeProducao)?.toLocaleString() ?? '45.000'}</span><span className="text-right">R$ {historico.custos?.inputs?.custoVariavelUnitario ?? 15}</span>
                    </div>
                    <div className="px-3 py-1.5 bg-teal-50 font-bold text-teal-900 grid grid-cols-3">
                      <span>Unitário Final</span><span>R$ {historico.custos?.resultado?.custoTotal?.toLocaleString() ?? '65.000'}</span><span className="text-right text-teal-700">R$ {custoUnit}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-3 mt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-teal-700 group-hover:text-teal-800">
                  <span>Acessar simulador</span><ArrowRight size={14} />
                </div>
              </div>

              {/* 5. CALCULADORA DE DIMENSIONAMENTO */}
              <div onClick={() => setAbaAtiva('dimensionamento')} className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm hover:shadow-md hover:border-teal-600 transition-all cursor-pointer group flex flex-col justify-between">
                <div>
                  <div className="flex items-start gap-3 mb-3">
                    <div className="w-10 h-10 rounded-lg bg-slate-900 text-teal-400 flex items-center justify-center shrink-0"><Sliders size={20} /></div>
                    <div>
                      <h3 className="font-bold text-xs text-slate-900 uppercase tracking-wide">DIMENSIONAMENTO DE RECURSOS</h3>
                      <p className="text-[11px] text-slate-500">Recursos e capacidade para atender à demanda</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 my-3 bg-slate-50 p-3 rounded-lg border border-slate-100 text-center">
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

                  <div className="bg-slate-100/70 p-2 rounded text-[10px] text-slate-600 text-center">
                    Capacidade por recurso: <b>{historico.dimensionamento?.resultado?.capacidadePorRecurso ?? 1440} un</b>
                  </div>
                </div>

                <div className="pt-3 mt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-teal-700 group-hover:text-teal-800">
                  <span>Acessar dimensionamento</span><ArrowRight size={14} />
                </div>
              </div>

              {/* 6. SIMULADOR DE GARGALOS */}
              <div onClick={() => setAbaAtiva('gargalos')} className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm hover:shadow-md hover:border-teal-600 transition-all cursor-pointer group flex flex-col justify-between">
                <div>
                  <div className="flex items-start gap-3 mb-3">
                    <div className="w-10 h-10 rounded-lg bg-slate-900 text-teal-400 flex items-center justify-center shrink-0"><GitCommit size={20} /></div>
                    <div>
                      <h3 className="font-bold text-xs text-slate-900 uppercase tracking-wide">SIMULADOR DE GARGALOS</h3>
                      <p className="text-[11px] text-slate-500">Identificação de restrições produtivas na linha</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-4 gap-1.5 my-3 text-center text-[9px]">
                    {estacoesLista.map((est, idx) => {
                      const isGar = est.nome === gargaloNome;
                      return (
                        <div key={idx} className={`p-1.5 rounded border ${isGar ? 'bg-rose-50 border-rose-300 text-rose-800 font-bold' : 'bg-slate-50 border-slate-200 text-slate-700'}`}>
                          <span className="block truncate">{est.nome}</span>
                          <span className="text-[10px] font-extrabold">{est.capacidade}</span>
                        </div>
                      );
                    })}
                  </div>

                  <div className="bg-rose-50 border border-rose-200 p-2 rounded flex items-center gap-2 text-[10px]">
                    <AlertTriangle className="text-rose-600 shrink-0" size={14} />
                    <span className="text-slate-700">Restrição crítica em: <b>{gargaloNome}</b></span>
                  </div>
                </div>

                <div className="pt-3 mt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-teal-700 group-hover:text-teal-800">
                  <span>Acessar simulador</span><ArrowRight size={14} />
                </div>
              </div>

            </div>
          )}

          {abaAtiva === 'oee' && <CalculadoraOEE dadosSalvos={historico.oee} onSalvarDados={(d) => atualizarModulo('oee', d)} />}
          {abaAtiva === 'capacidade' && <SimuladorCapacidade dadosSalvos={historico.capacidade} onSalvarDados={(d) => atualizarModulo('capacidade', d)} />}
          {abaAtiva === 'produtividade' && <CalculadoraProdutividade dadosSalvos={historico.produtividade} onSalvarDados={(d) => atualizarModulo('produtividade', d)} />}
          {abaAtiva === 'custos' && <SimuladorCustos dadosSalvos={historico.custos} onSalvarDados={(d) => atualizarModulo('custos', d)} />}
          {abaAtiva === 'dimensionamento' && <CalculadoraDimensionamento dadosSalvos={historico.dimensionamento} onSalvarDados={(d) => atualizarModulo('dimensionamento', d)} />}
          {abaAtiva === 'gargalos' && <SimuladorGargalos dadosSalvos={historico.gargalos} onSalvarDados={(d) => atualizarModulo('gargalos', d)} />}

        </main>
      </div>
    </div>
  );
}