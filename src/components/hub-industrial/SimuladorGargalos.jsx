import React, { useState } from 'react';
import { GitCommit, Play, AlertTriangle } from 'lucide-react';

export default function SimuladorGargalos({ dadosSalvos, onSalvarDados }) {
  const [estacoes, setEstacoes] = useState(dadosSalvos?.inputs?.estacoes || [
    { nome: 'Corte', capacidade: 120 },
    { nome: 'Usinagem', capacidade: 75 },
    { nome: 'Montagem', capacidade: 150 },
    { nome: 'Embalagem', capacidade: 200 }
  ]);

  const [resultado, setResultado] = useState(dadosSalvos?.resultado || { gargalo: 'Usinagem', capacidadeGargalo: 75 });

  const handleCapacidadeChange = (index, novaCap) => {
    const novas = [...estacoes];
    novas[index].capacidade = Number(novaCap);
    setEstacoes(novas);
  };

  const calcular = (e) => {
    e.preventDefault();
    let gar = estacoes[0];
    estacoes.forEach(est => {
      if (est.capacidade < gar.capacidade) gar = est;
    });
    const res = { gargalo: gar.nome, capacidadeGargalo: gar.capacidade };
    setResultado(res);
    onSalvarDados({ inputs: { estacoes }, resultado: res });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <form onSubmit={calcular} className="lg:col-span-5 bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-4">
        <div className="flex items-center gap-2 border-b border-slate-100 pb-3 mb-4">
          <GitCommit className="text-teal-700" size={20} />
          <h3 className="font-bold text-slate-800">Capacidade por Estação (peças/h)</h3>
        </div>
        {estacoes.map((est, i) => (
          <div key={i} className="flex items-center gap-3">
            <input 
              type="text" 
              value={est.nome} 
              onChange={(e) => {
                const novas = [...estacoes];
                novas[i].nome = e.target.value;
                setEstacoes(novas);
              }}
              className="w-1/2 px-3 py-2 border rounded-lg text-sm bg-slate-50 font-medium" 
            />
            <input 
              type="number" 
              value={est.capacidade} 
              onChange={(e) => handleCapacidadeChange(i, e.target.value)}
              className="w-1/2 px-3 py-2 border rounded-lg text-sm" 
            />
          </div>
        ))}
        <button type="submit" className="w-full bg-slate-900 hover:bg-teal-800 text-white font-semibold py-2.5 rounded-lg text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer mt-4">
          <Play size={16} /> Identificar Gargalos
        </button>
      </form>
      <div className="lg:col-span-7 bg-white rounded-xl border border-slate-200 p-6 shadow-sm flex flex-col justify-between">
        <div>
          <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3 mb-6">Análise de Restrição Produtiva</h3>
          <div className="bg-rose-50 border border-rose-200 p-5 rounded-xl flex items-center gap-4 my-4">
            <div className="w-12 h-12 rounded-xl bg-rose-600 text-white flex items-center justify-center shrink-0">
              <AlertTriangle size={24} />
            </div>
            <div>
              <span className="text-xs font-bold text-rose-600 uppercase tracking-wider block">Gargalo Identificado</span>
              <h4 className="text-lg font-extrabold text-slate-900">{resultado.gargalo} ({resultado.capacidadeGargalo} pç/h)</h4>
              <p className="text-xs text-slate-600 mt-0.5">Esta estação limita o fluxo máximo de toda a linha produtiva.</p>
            </div>
          </div>
          <div className="space-y-3 mt-6">
            <h4 className="text-xs font-bold text-slate-500 uppercase">Vazão Atual das Estações:</h4>
            {estacoes.map((est, i) => {
              const isGargalo = est.nome === resultado.gargalo;
              return (
                <div key={i} className="flex items-center justify-between text-xs bg-slate-50 p-3 rounded-lg border">
                  <span className="font-semibold text-slate-700">{est.nome}</span>
                  <span className={`font-bold px-2.5 py-1 rounded-full ${isGargalo ? 'bg-rose-100 text-rose-700' : 'bg-teal-100 text-teal-800'}`}>
                    {est.capacidade} pç/h {isGargalo && '• (Gargalo)'}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}