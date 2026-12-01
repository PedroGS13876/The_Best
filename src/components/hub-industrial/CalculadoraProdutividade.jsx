import React, { useState } from 'react';
import { PieChart, Play } from 'lucide-react';

export default function CalculadoraProdutividade({ dadosSalvos, onSalvarDados }) {
  const [form, setForm] = useState(dadosSalvos?.inputs || { colaboradores: 12, horasTrabalhadas: 8, totalProduzido: 1800 });
  const [resultado, setResultado] = useState(dadosSalvos?.resultado || { pph: 18.75, producaoPorOperador: 150, totalHomensHoras: 96 });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: Number(e.target.value) });

  const calcular = (e) => {
    e.preventDefault();
    const totalHH = form.colaboradores * form.horasTrabalhadas;
    const pphVal = totalHH > 0 ? (form.totalProduzido / totalHH).toFixed(2) : 0;
    const porOp = form.colaboradores > 0 ? Math.round(form.totalProduzido / form.colaboradores) : 0;
    const res = { pph: Number(pphVal), producaoPorOperador: porOp, totalHomensHoras: totalHH };
    setResultado(res);
    onSalvarDados({ inputs: form, resultado: res });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <form onSubmit={calcular} className="lg:col-span-5 bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-4">
        <div className="flex items-center gap-2 border-b border-slate-100 pb-3 mb-4">
          <PieChart className="text-teal-700" size={20} />
          <h3 className="font-bold text-slate-800">Parâmetros de Mão de Obra</h3>
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">Número de Colaboradores</label>
          <input type="number" name="colaboradores" value={form.colaboradores} onChange={handleChange} className="w-full px-3 py-2 border rounded-lg text-sm" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">Horas Trabalhadas (cada)</label>
          <input type="number" name="horasTrabalhadas" value={form.horasTrabalhadas} onChange={handleChange} className="w-full px-3 py-2 border rounded-lg text-sm" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">Total Produzido no Período</label>
          <input type="number" name="totalProduzido" value={form.totalProduzido} onChange={handleChange} className="w-full px-3 py-2 border rounded-lg text-sm" />
        </div>
        <button type="submit" className="w-full bg-slate-900 hover:bg-teal-800 text-white font-semibold py-2.5 rounded-lg text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer">
          <Play size={16} /> Calcular Produtividade
        </button>
      </form>
      <div className="lg:col-span-7 bg-white rounded-xl border border-slate-200 p-6 shadow-sm flex flex-col justify-between">
        <div>
          <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3 mb-6">Indicadores de Homem-Hora</h3>
          <div className="grid grid-cols-2 gap-6 my-4">
            <div className="bg-slate-50 p-6 rounded-xl border text-center">
              <span className="text-xs text-slate-400 block mb-1">Produtividade (PPH)</span>
              <span className="text-3xl font-extrabold text-teal-700">{resultado.pph}</span>
              <span className="text-xs text-slate-500 block mt-1">peças / homem-hora</span>
            </div>
            <div className="bg-slate-50 p-6 rounded-xl border text-center">
              <span className="text-xs text-slate-400 block mb-1">Média por Operador</span>
              <span className="text-3xl font-extrabold text-slate-900">{resultado.producaoPorOperador}</span>
              <span className="text-xs text-slate-500 block mt-1">peças / colaborador</span>
            </div>
          </div>
        </div>
        <div className="p-3 bg-slate-50 rounded-lg text-xs text-slate-600 text-center">
          Total de esforço alocado: <strong>{resultado.totalHomensHoras} Homens-Hora</strong> para {form.totalProduzido} peças.
        </div>
      </div>
    </div>
  );
}