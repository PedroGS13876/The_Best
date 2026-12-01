import React, { useState } from 'react';
import { Sliders, Play } from 'lucide-react';

export default function CalculadoraDimensionamento({ dadosSalvos, onSalvarDados }) {
  const [form, setForm] = useState(dadosSalvos?.inputs || { demandaDesejada: 4000, tempoDisponivelHoras: 160, tempoCicloSeg: 80, oeeEsperado: 85 });
  const [resultado, setResultado] = useState(dadosSalvos?.resultado || { recursosNecessarios: 3, capacidadePorRecurso: 1440, demanda: 4000 });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: Number(e.target.value) });

  const calcular = (e) => {
    e.preventDefault();
    const segUteis = form.tempoDisponivelHoras * 3600 * (form.oeeEsperado / 100);
    const capRec = form.tempoCicloSeg > 0 ? segUteis / form.tempoCicloSeg : 1;
    const recNec = capRec > 0 ? Math.ceil(form.demandaDesejada / capRec) : 1;
    const res = { recursosNecessarios: Math.max(1, recNec), capacidadePorRecurso: Math.round(capRec), demanda: form.demandaDesejada };
    setResultado(res);
    onSalvarDados({ inputs: form, resultado: res });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <form onSubmit={calcular} className="lg:col-span-5 bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-4">
        <div className="flex items-center gap-2 border-b border-slate-100 pb-3 mb-4">
          <Sliders className="text-teal-700" size={20} />
          <h3 className="font-bold text-slate-800">Parâmetros de Dimensionamento</h3>
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">Demanda Desejada (peças)</label>
          <input type="number" name="demandaDesejada" value={form.demandaDesejada} onChange={handleChange} className="w-full px-3 py-2 border rounded-lg text-sm" />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Tempo Disponível (h)</label>
            <input type="number" name="tempoDisponivelHoras" value={form.tempoDisponivelHoras} onChange={handleChange} className="w-full px-3 py-2 border rounded-lg text-sm" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Tempo Ciclo (seg)</label>
            <input type="number" name="tempoCicloSeg" value={form.tempoCicloSeg} onChange={handleChange} className="w-full px-3 py-2 border rounded-lg text-sm" />
          </div>
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">OEE Esperado (%)</label>
          <input type="number" name="oeeEsperado" value={form.oeeEsperado} onChange={handleChange} className="w-full px-3 py-2 border rounded-lg text-sm" />
        </div>
        <button type="submit" className="w-full bg-slate-900 hover:bg-teal-800 text-white font-semibold py-2.5 rounded-lg text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer">
          <Play size={16} /> Dimensionar Recursos
        </button>
      </form>
      <div className="lg:col-span-7 bg-white rounded-xl border border-slate-200 p-6 shadow-sm flex flex-col justify-between">
        <div>
          <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3 mb-6">Resultado do Dimensionamento</h3>
          <div className="bg-slate-50 p-6 rounded-xl border text-center my-6">
            <span className="text-xs text-slate-400 block mb-1 uppercase font-bold tracking-wider">Recursos Necessários (Máquinas/Equipe)</span>
            <span className="text-5xl font-extrabold text-teal-700 block my-3">{resultado.recursosNecessarios}</span>
            <span className="text-xs text-slate-600">unidades operacionais para atender à demanda de {form.demandaDesejada} peças.</span>
          </div>
        </div>
        <div className="p-3 bg-slate-50 rounded-lg text-xs text-slate-600 text-center">
          Cada recurso possui capacidade útil estimada em <strong>{resultado.capacidadePorRecurso} peças</strong> no período.
        </div>
      </div>
    </div>
  );
}