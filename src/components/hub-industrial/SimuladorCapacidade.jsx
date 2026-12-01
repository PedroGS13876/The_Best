import React, { useState } from 'react';
import { BarChart3, Play } from 'lucide-react';

export default function SimuladorCapacidade({ dadosSalvos, onSalvarDados }) {
  const [form, setForm] = useState(dadosSalvos?.inputs || { turnosDia: 2, horasTurno: 8, diasMes: 22, tempoCicloSeg: 30, eficiencia: 85 });
  const [resultado, setResultado] = useState(dadosSalvos?.resultado || { porTurno: 480, porDia: 960, porMes: 21120, eficiencia: 85 });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: Number(e.target.value) });

  const calcular = (e) => {
    e.preventDefault();
    const segTurno = form.horasTurno * 3600;
    const pTurno = Math.round((segTurno / form.tempoCicloSeg) * (form.eficiencia / 100));
    const pDia = pTurno * form.turnosDia;
    const pMes = pDia * form.diasMes;
    const res = { porTurno: pTurno, porDia: pDia, porMes: pMes, eficiencia: form.eficiencia };
    setResultado(res);
    onSalvarDados({ inputs: form, resultado: res });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <form onSubmit={calcular} className="lg:col-span-5 bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-4">
        <div className="flex items-center gap-2 border-b border-slate-100 pb-3 mb-4">
          <BarChart3 className="text-teal-700" size={20} />
          <h3 className="font-bold text-slate-800">Parâmetros de Capacidade</h3>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Turnos por Dia</label>
            <input type="number" name="turnosDia" value={form.turnosDia} onChange={handleChange} className="w-full px-3 py-2 border rounded-lg text-sm" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Horas por Turno</label>
            <input type="number" name="horasTurno" value={form.horasTurno} onChange={handleChange} className="w-full px-3 py-2 border rounded-lg text-sm" />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Dias Úteis / Mês</label>
            <input type="number" name="diasMes" value={form.diasMes} onChange={handleChange} className="w-full px-3 py-2 border rounded-lg text-sm" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Tempo Ciclo (seg)</label>
            <input type="number" name="tempoCicloSeg" value={form.tempoCicloSeg} onChange={handleChange} className="w-full px-3 py-2 border rounded-lg text-sm" />
          </div>
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">Eficiência Média (%)</label>
          <input type="number" name="eficiencia" value={form.eficiencia} onChange={handleChange} className="w-full px-3 py-2 border rounded-lg text-sm" />
        </div>
        <button type="submit" className="w-full bg-slate-900 hover:bg-teal-800 text-white font-semibold py-2.5 rounded-lg text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer">
          <Play size={16} /> Simular Capacidade
        </button>
      </form>
      <div className="lg:col-span-7 bg-white rounded-xl border border-slate-200 p-6 shadow-sm flex flex-col justify-between">
        <div>
          <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3 mb-6">Projeção de Produção</h3>
          <div className="grid grid-cols-3 gap-4 text-center my-6">
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
              <span className="text-xs text-slate-400 block mb-1">Por Turno</span>
              <span className="text-2xl font-extrabold text-slate-900">{resultado.porTurno}</span>
              <span className="text-[10px] text-slate-500 block mt-1">unidades</span>
            </div>
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
              <span className="text-xs text-slate-400 block mb-1">Por Dia</span>
              <span className="text-2xl font-extrabold text-teal-700">{resultado.porDia}</span>
              <span className="text-[10px] text-slate-500 block mt-1">unidades</span>
            </div>
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
              <span className="text-xs text-slate-400 block mb-1">Por Mês</span>
              <span className="text-2xl font-extrabold text-slate-900">{resultado.porMes}</span>
              <span className="text-[10px] text-slate-500 block mt-1">unidades</span>
            </div>
          </div>
        </div>
        <div className="p-3 bg-teal-50 rounded-lg text-xs text-teal-800 font-medium text-center">
          Simulação calculada com base em {form.eficiencia}% de eficiência operacional planejada.
        </div>
      </div>
    </div>
  );
}