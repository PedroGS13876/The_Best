import React, { useState, useEffect } from 'react';
import {
  Settings, BarChart3, PieChart,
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
  { id: 'dashboard', nome: 'Painel de Controle', pílula: 'PAINEL' },
  { id: 'oee', nome: 'Eficiência da Linha', pílula: 'EFICIÊNCIA' },
  { id: 'capacidade', nome: 'Quanto Consegue Produzir', pílula: 'PRODUÇÃO' },
  { id: 'produtividade', nome: 'Produção por Pessoa e Hora', pílula: 'PRODUTIVIDADE' },
  { id: 'custos', nome: 'Custos e Preço por Peça', pílula: 'CUSTOS' },
  { id: 'dimensionamento', nome: 'Máquinas e Equipe Necessárias', pílula: 'RECURSOS' },
  { id: 'gargalos', nome: 'Onde a Produção Trava', pílula: 'GARGALOS' },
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

  const oeeVal = historico.oee?.resultado?.oee ?? 78.7;
  const capDia = historico.capacidade?.resultado?.porDia ?? 960;
  const pphVal = historico.produtividade?.resultado?.pph ?? 18.75;
  const custoUnit = historico.custos?.resultado?.custoUnitario ?? 21.67;
  const recNec = historico.dimensionamento?.resultado?.recursosNecessarios ?? 3;
  const gargaloNome = historico.gargalos?.resultado?.gargalo ?? 'Usinagem';
  const estacoesLista = historico.gargalos?.inputs?.estacoes || DADOS_INICIAIS.gargalos.inputs.estacoes;

  return (
    <div className="min-h-[80vh] bg-slate-100 font-sans text-slate-800 pt-24 lg:pt-28 pb-16 px-4 sm:px-6">
      <div className="w-full max-w-6xl mx-auto">

        {/* BARRA HORIZONTAL DE PÍLULAS CENTRALIZADA */}
        <div className="w-full bg-white rounded-2xl border border-slate-200/80 shadow-sm px-3 py-3 mt-2 mb-6 sticky top-20 lg:top-24 z-30">
          <div className="flex items-center lg:justify-center gap-2 overflow-x-auto pb-0.5">
            {FERRAMENTAS.map((item) => {
              const ativo = abaAtiva === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setAbaAtiva(item.id)}
                  className={`px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                    ativo
                      ? 'bg-slate-900 text-white shadow-xs'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {item.pílula}
                </button>
              );
            })}
          </div>
        </div>

        {/* ========================================================================= */}
        {/* PAINEL DE CONTROLE EXECUTIVO                                              */}
        {/* ========================================================================= */}
        {abaAtiva === 'dashboard' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 auto-rows-fr">

            {/* 1. EFICIÊNCIA DA LINHA */}
            <div onClick={() => setAbaAtiva('oee')} className="h-full bg-white rounded-3xl border border-slate-200/80 p-7 shadow-sm hover:shadow-md hover:border-teal-600 transition-all cursor-pointer group flex flex-col justify-between">
              <div>
                <div className="flex items-start gap-3.5 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-slate-900 text-teal-400 flex items-center justify-center shrink-0"><Settings size={24} /></div>
                  <div>
                    <h3 className="font-bold text-base text-slate-900 leading-snug">EFICIÊNCIA DA LINHA</h3>
                    <p className="text-xs sm:text-sm text-slate-500 mt-0.5">Tempo rodando, ritmo e peças sem defeito</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 bg-slate-50 p-3.5 rounded-2xl border border-slate-100 h-[136px]">
                  <div className="relative w-20 h-20 flex items-center justify-center shrink-0">
                    <svg className="w-full h-full transform -rotate-90" viewBox="0 0 80 80">
                      <circle cx="40" cy="40" r="30" stroke="#e2e8f0" strokeWidth="6" fill="transparent" />
                      <circle cx="40" cy="40" r="30" stroke="#0f172a" strokeWidth="6" fill="transparent"
                        strokeDasharray={2 * Math.PI * 30}
                        strokeDashoffset={(2 * Math.PI * 30) - (oeeVal / 100) * (2 * Math.PI * 30)}
                        strokeLinecap="round" />
                    </svg>
                    <div className="absolute text-center">
                      <span className="text-sm font-extrabold text-slate-900 block leading-tight">{oeeVal}%</span>
                      <span className="text-[10px] font-bold text-slate-500 uppercase">Geral</span>
                    </div>
                  </div>

                  <div className="flex-1 space-y-2 text-xs">
                    <div>
                      <div className="flex justify-between font-bold text-slate-700"><span>Tempo ativo</span><span>{historico.oee?.resultado?.disponibilidade ?? 91.7}%</span></div>
                      <div className="w-full bg-slate-200 h-2 rounded-full mt-0.5"><div className="bg-slate-900 h-2 rounded-full" style={{ width: `${historico.oee?.resultado?.disponibilidade ?? 91.7}%` }}></div></div>
                    </div>
                    <div>
                      <div className="flex justify-between font-bold text-slate-700"><span>Ritmo</span><span>{historico.oee?.resultado?.performance ?? 88.6}%</span></div>
                      <div className="w-full bg-slate-200 h-2 rounded-full mt-0.5"><div className="bg-teal-600 h-2 rounded-full" style={{ width: `${historico.oee?.resultado?.performance ?? 88.6}%` }}></div></div>
                    </div>
                    <div>
                      <div className="flex justify-between font-bold text-slate-700"><span>Qualidade</span><span>{historico.oee?.resultado?.qualidade ?? 96.9}%</span></div>
                      <div className="w-full bg-slate-200 h-2 rounded-full mt-0.5"><div className="bg-teal-500 h-2 rounded-full" style={{ width: `${historico.oee?.resultado?.qualidade ?? 96.9}%` }}></div></div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-1 text-center bg-slate-100/70 p-2.5 rounded-xl text-xs text-slate-700 mt-3.5">
                  <div><b>{historico.oee?.inputs?.tempoPlanejado ?? 480}m</b><span className="block text-[11px] text-slate-500">Turno</span></div>
                  <div className="border-x border-slate-200"><b>{historico.oee?.inputs?.tempoParada ?? 40}m</b><span className="block text-[11px] text-slate-500">Paradas</span></div>
                  <div><b>{historico.oee?.inputs?.tempoCicloIdeal ?? 12}s</b><span className="block text-[11px] text-slate-500">Por peça</span></div>
                </div>
              </div>

              <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between text-sm font-semibold text-teal-700 group-hover:text-teal-800">
                <span>Abrir ferramenta</span><ArrowRight size={16} />
              </div>
            </div>

            {/* 2. QUANTO CONSEGUE PRODUZIR */}
            <div onClick={() => setAbaAtiva('capacidade')} className="h-full bg-white rounded-3xl border border-slate-200/80 p-7 shadow-sm hover:shadow-md hover:border-teal-600 transition-all cursor-pointer group flex flex-col justify-between">
              <div>
                <div className="flex items-start gap-3.5 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-slate-900 text-teal-400 flex items-center justify-center shrink-0"><BarChart3 size={24} /></div>
                  <div>
                    <h3 className="font-bold text-base text-slate-900 leading-snug">QUANTO CONSEGUE PRODUZIR</h3>
                    <p className="text-xs sm:text-sm text-slate-500 mt-0.5">Estimativa por turno, dia e mês</p>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2.5 bg-slate-50 p-3 rounded-2xl border border-slate-100 text-center h-[136px] items-center">
                  <div className="bg-white p-2.5 rounded-xl border border-slate-200 h-full flex flex-col justify-between">
                    <span className="text-xs font-bold text-slate-500 block">TURNO</span>
                    <span className="text-base font-extrabold text-slate-900">{historico.capacidade?.resultado?.porTurno ?? 480}</span>
                    <div className="w-full bg-slate-100 h-7 rounded-md flex items-end justify-center pb-0.5">
                      <div className="w-4 bg-slate-800 h-5 rounded-t"></div>
                    </div>
                  </div>
                  <div className="bg-white p-2.5 rounded-xl border border-slate-200 h-full flex flex-col justify-between">
                    <span className="text-xs font-bold text-slate-500 block">DIA</span>
                    <span className="text-base font-extrabold text-teal-700">{capDia}</span>
                    <div className="w-full bg-slate-100 h-7 rounded-md flex items-end justify-center pb-0.5">
                      <div className="w-4 bg-teal-600 h-6 rounded-t"></div>
                    </div>
                  </div>
                  <div className="bg-white p-2.5 rounded-xl border border-slate-200 h-full flex flex-col justify-between">
                    <span className="text-xs font-bold text-slate-500 block">MÊS</span>
                    <span className="text-base font-extrabold text-slate-900">{historico.capacidade?.resultado?.porMes ?? 21120}</span>
                    <div className="w-full bg-slate-100 h-7 rounded-md flex items-end justify-center pb-0.5">
                      <div className="w-4 bg-slate-900 h-7 rounded-t"></div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 text-center text-xs bg-slate-100/70 p-2.5 rounded-xl mt-3.5">
                  <div><span className="text-slate-500 block">Aproveitamento</span><b>{historico.capacidade?.inputs?.eficiencia ?? 85}%</b></div>
                  <div className="border-l border-slate-200"><span className="text-slate-500 block">Ritmo máximo</span><b className="text-teal-700">100%</b></div>
                </div>
              </div>

              <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between text-sm font-semibold text-teal-700 group-hover:text-teal-800">
                <span>Abrir simulador</span><ArrowRight size={16} />
              </div>
            </div>

            {/* 3. PRODUÇÃO POR PESSOA E HORA */}
            <div onClick={() => setAbaAtiva('produtividade')} className="h-full bg-white rounded-3xl border border-slate-200/80 p-7 shadow-sm hover:shadow-md hover:border-teal-600 transition-all cursor-pointer group flex flex-col justify-between">
              <div>
                <div className="flex items-start gap-3.5 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-slate-900 text-teal-400 flex items-center justify-center shrink-0"><PieChart size={24} /></div>
                  <div>
                    <h3 className="font-bold text-base text-slate-900 leading-snug">PRODUÇÃO POR PESSOA E HORA</h3>
                    <p className="text-xs sm:text-sm text-slate-500 mt-0.5">Rendimento da equipe por hora e turno</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5 bg-slate-50 p-3.5 rounded-2xl border border-slate-100 text-center h-[136px] items-center">
                  <div>
                    <span className="text-xs text-slate-500 block uppercase font-bold">Por Hora</span>
                    <span className="text-xl font-extrabold text-teal-700">{pphVal}</span>
                    <span className="text-xs text-slate-500 block">peças / pessoa-hora</span>
                  </div>
                  <div className="border-l border-slate-200 pl-2">
                    <span className="text-xs text-slate-500 block uppercase font-bold">Por Pessoa</span>
                    <span className="text-xl font-extrabold text-slate-900">{historico.produtividade?.resultado?.producaoPorOperador ?? 150}</span>
                    <span className="text-xs text-slate-500 block">peças no período</span>
                  </div>
                </div>

                <div className="flex items-center justify-between bg-slate-100/70 p-2.5 rounded-xl text-xs text-slate-700 mt-3.5">
                  <span>Equipe: <b>{historico.produtividade?.inputs?.colaboradores ?? 12} pessoas</b></span>
                  <span>Horas totais: <b>{historico.produtividade?.resultado?.totalHomensHoras ?? 96}h</b></span>
                </div>
              </div>

              <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between text-sm font-semibold text-teal-700 group-hover:text-teal-800">
                <span>Abrir ferramenta</span><ArrowRight size={16} />
              </div>
            </div>

            {/* 4. CUSTOS E PREÇO POR PEÇA */}
            <div onClick={() => setAbaAtiva('custos')} className="h-full bg-white rounded-3xl border border-slate-200/80 p-7 shadow-sm hover:shadow-md hover:border-teal-600 transition-all cursor-pointer group flex flex-col justify-between">
              <div>
                <div className="flex items-start gap-3.5 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-slate-900 text-teal-400 flex items-center justify-center shrink-0"><DollarSign size={24} /></div>
                  <div>
                    <h3 className="font-bold text-base text-slate-900 leading-snug">CUSTOS E PREÇO POR PEÇA</h3>
                    <p className="text-xs sm:text-sm text-slate-500 mt-0.5">Gastos fixos, gastos por peça e custo final</p>
                  </div>
                </div>

                <div className="bg-slate-50 rounded-2xl border border-slate-100 overflow-hidden text-xs">
                  <div className="bg-slate-200/70 px-3.5 py-2 font-bold text-slate-700 grid grid-cols-3">
                    <span>Gasto</span><span>Total (R$)</span><span className="text-right">Por peça</span>
                  </div>
                  <div className="px-3.5 py-2.5 border-b border-slate-100 grid grid-cols-3 text-slate-600">
                    <span>Fixos</span><span>R$ {historico.custos?.inputs?.custosFixos?.toLocaleString() ?? '20.000'}</span><span className="text-right">-</span>
                  </div>
                  <div className="px-3.5 py-2.5 border-b border-slate-100 grid grid-cols-3 text-slate-600">
                    <span>Produção</span><span>R$ {(historico.custos?.inputs?.custoVariavelUnitario * historico.custos?.inputs?.volumeProducao)?.toLocaleString() ?? '45.000'}</span><span className="text-right">R$ {historico.custos?.inputs?.custoVariavelUnitario ?? 15}</span>
                  </div>
                  <div className="px-3.5 py-2.5 bg-teal-50 font-bold text-teal-900 grid grid-cols-3">
                    <span>Custo/peça</span><span>R$ {historico.custos?.resultado?.custoTotal?.toLocaleString() ?? '65.000'}</span><span className="text-right text-teal-700">R$ {custoUnit}</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between text-sm font-semibold text-teal-700 group-hover:text-teal-800">
                <span>Abrir simulador</span><ArrowRight size={16} />
              </div>
            </div>

            {/* 5. MÁQUINAS E EQUIPE NECESSÁRIAS */}
            <div onClick={() => setAbaAtiva('dimensionamento')} className="h-full bg-white rounded-3xl border border-slate-200/80 p-7 shadow-sm hover:shadow-md hover:border-teal-600 transition-all cursor-pointer group flex flex-col justify-between">
              <div>
                <div className="flex items-start gap-3.5 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-slate-900 text-teal-400 flex items-center justify-center shrink-0"><Sliders size={24} /></div>
                  <div>
                    <h3 className="font-bold text-base text-slate-900 leading-snug">MÁQUINAS E EQUIPE NECESSÁRIAS</h3>
                    <p className="text-xs sm:text-sm text-slate-500 mt-0.5">Quantos recursos pedir para bater a meta</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5 bg-slate-50 p-3.5 rounded-2xl border border-slate-100 text-center h-[136px] items-center">
                  <div>
                    <span className="text-xs text-slate-500 block uppercase font-bold">Precisa de</span>
                    <span className="text-2xl font-extrabold text-teal-700">{recNec}</span>
                    <span className="text-xs text-slate-500 block">máquinas / pessoas</span>
                  </div>
                  <div className="border-l border-slate-200 pl-2">
                    <span className="text-xs text-slate-500 block uppercase font-bold">Meta</span>
                    <span className="text-2xl font-extrabold text-slate-900">{historico.dimensionamento?.inputs?.demandaDesejada ?? 4000}</span>
                    <span className="text-xs text-slate-500 block">peças no período</span>
                  </div>
                </div>

                <div className="bg-slate-100/70 p-2.5 rounded-xl text-xs text-slate-700 text-center mt-3.5">
                  Cada recurso faz: <b>{historico.dimensionamento?.resultado?.capacidadePorRecurso ?? 1440} peças</b>
                </div>
              </div>

              <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between text-sm font-semibold text-teal-700 group-hover:text-teal-800">
                <span>Abrir ferramenta</span><ArrowRight size={16} />
              </div>
            </div>

            {/* 6. ONDE A PRODUÇÃO TRAVA */}
            <div onClick={() => setAbaAtiva('gargalos')} className="h-full bg-white rounded-3xl border border-slate-200/80 p-7 shadow-sm hover:shadow-md hover:border-teal-600 transition-all cursor-pointer group flex flex-col justify-between">
              <div>
                <div className="flex items-start gap-3.5 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-slate-900 text-teal-400 flex items-center justify-center shrink-0"><GitCommit size={24} /></div>
                  <div>
                    <h3 className="font-bold text-base text-slate-900 leading-snug">ONDE A PRODUÇÃO TRAVA</h3>
                    <p className="text-xs sm:text-sm text-slate-500 mt-0.5">Etapa mais lenta que segura o resto</p>
                  </div>
                </div>

                <div className="grid grid-cols-4 gap-1.5 text-center text-xs h-[136px] items-center">
                  {estacoesLista.map((est, idx) => {
                    const isGar = est.nome === gargaloNome;
                    return (
                      <div key={idx} className={`h-full flex flex-col justify-center p-1.5 rounded-xl border ${isGar ? 'bg-rose-50 border-rose-300 text-rose-800 font-bold' : 'bg-slate-50 border-slate-200 text-slate-700'}`}>
                        <span className="truncate text-[11px]">{est.nome}</span>
                        <span className="text-xs font-extrabold mt-0.5">{est.capacidade}</span>
                      </div>
                    );
                  })}
                </div>

                <div className="bg-rose-50 border border-rose-200 p-2.5 rounded-xl flex items-center gap-2 text-xs mt-3.5">
                  <AlertTriangle className="text-rose-600 shrink-0" size={16} />
                  <span className="text-slate-700 truncate">Trava principal em: <b>{gargaloNome}</b></span>
                </div>
              </div>

              <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between text-sm font-semibold text-teal-700 group-hover:text-teal-800">
                <span>Abrir simulador</span><ArrowRight size={16} />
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