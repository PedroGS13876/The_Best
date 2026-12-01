import React, { useState } from 'react';
import { DollarSign, Play } from 'lucide-react';

export default function SimuladorCustos({ dadosSalvos, onSalvarDados }) {
  const [form, setForm] = useState(dadosSalvos?.inputs || { custosFixos: 20000, custoVariavelUnitario: 15, volumeProducao: 3000 });
  const [resultado, setResultado] = useState(dadosSalvos?.resultado || { custoTotal: 65000, custoVariavelTotal: 45000, custoUnitario: 21.67 });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: Number(e.target.value) });

  const calcular = (e) => {
    e.preventDefault();
    const varTotal = form.custoVariavelUnitario * form.volumeProducao;
    const tot = form.custosFixos + varTotal;
    const unit = form.volumeProducao > 0 ? (tot / form.volumeProducao).toFixed(2) : 0;
    const res = { custoTotal: tot, custoVariavelTotal: varTotal, custoUnitario: Number(unit) };
    setResultado(res);
    onSalvarDados({ inputs: form, resultado: res });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <form onSubmit={calcular} className="lg:col-span-5 bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-4">
        <div className="flex items-center gap-2 border-b border-slate-100 pb-3 mb-4">
          <DollarSign className="text-teal-700" size={20} />
          <h3 className="font-bold text-slate-800">Parâmetros Financeiros</h3>
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">Custos Fixos Totais (R$)</label>
          <input type="number" name="custosFixos" value={form.custosFixos} onChange={handleChange} className="w-full px-3 py-2 border rounded-lg text-sm" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">Custo Variável Unitário (R$/peça)</label>
          <input type="number" name="custoVariavelUnitario" value={form.custoVariavelUnitario} onChange={handleChange} className="w-full px-3 py-2 border rounded-lg text-sm" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">Volume de Produção (unidades)</label>
          <input type="number" name="volumeProducao" value={form.volumeProducao} onChange={handleChange} className="w-full px-3 py-2 border rounded-lg text-sm" />
        </div>
        <button type="submit" className="w-full bg-slate-900 hover:bg-teal-800 text-white font-semibold py-2.5 rounded-lg text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer">
          <Play size={16} /> Calcular Custos
        </button>
      </form>
      <div className="lg:col-span-7 bg-white rounded-xl border border-slate-200 p-6 shadow-sm flex flex-col justify-between">
        <div>
          <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3 mb-6">Breakdown de Custos Industriais</h3>
          <div className="grid grid-cols-3 gap-4 text-center my-6">
            <div className="bg-slate-50 p-4 rounded-xl border">
              <span className="text-xs text-slate-400 block mb-1">Custo Total</span>
              <span className="text-xl font-extrabold text-slate-900">R$ {resultado.custoTotal.toLocaleString()}</span>
            </div>
            <div className="bg-slate-50 p-4 rounded-xl border">
              <span className="text-xs text-slate-400 block mb-1">Custo Variável</span>
              <span className="text-xl font-extrabold text-slate-900">R$ {resultado.custoVariavelTotal.toLocaleString()}</span>
            </div>
            <div className="bg-slate-50 p-4 rounded-xl border bg-teal-50 border-teal-200">
              <span className="text-xs text-teal-800 block mb-1 font-semibold">Custo Unitário</span>
              <span className="text-xl font-extrabold text-teal-900">R$ {resultado.custoUnitario}</span>
            </div>
          </div>
        </div>
        <div className="p-3 bg-slate-50 rounded-lg text-xs text-slate-600 text-center">
          Custo unitário calculado para um lote de {form.volumeProducao} unidades produzidas.
        </div>
      </div>
    </div>
  );
}