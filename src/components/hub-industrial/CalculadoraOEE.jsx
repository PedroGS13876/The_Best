import React, { useState } from 'react';
import { Settings, Play, RotateCcw, CheckCircle2, AlertTriangle } from 'lucide-react';

export default function CalculadoraOEE({ dadosSalvos, onSalvarDados }) {
  const [form, setForm] = useState({
    tempoPlanejado: dadosSalvos?.inputs?.tempoPlanejado || 480,
    tempoParada: dadosSalvos?.inputs?.tempoParada || 40,
    tempoCicloIdeal: dadosSalvos?.inputs?.tempoCicloIdeal || 12,
    pecasTotais: dadosSalvos?.inputs?.pecasTotais || 1950,
    pecasBoas: dadosSalvos?.inputs?.pecasBoas || 1890,
  });

  const [resultado, setResultado] = useState(dadosSalvos?.resultado || {
    disponibilidade: 91.7,
    performance: 88.6,
    qualidade: 96.9,
    oee: 78.7,
    tempoOperacional: 440,
    refugos: 60,
    atualizadoEm: 'Padrão'
  });

  const [carregando, setCarregando] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: Number(value) }));
  };

  const calcularOEE = async (e) => {
    e.preventDefault();
    setCarregando(true);

    try {
      // Tenta enviar para a rota Serverless Node.js (/api/oee)
      const res = await fetch('/api/oee', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });

      if (res.ok) {
        const data = await res.json();
        setResultado(data);
        onSalvarDados({ inputs: form, resultado: data });
      } else {
        throw new Error('Fallback local');
      }
    } catch {
      // Fallback para funcionar perfeitamente no npm run dev local
      const tempoOperacional = Math.max(0, form.tempoPlanejado - form.tempoParada);
      const disp = tempoOperacional / form.tempoPlanejado;
      const perf = Math.min(1, (form.tempoCicloIdeal * form.pecasTotais) / (tempoOperacional * 60));
      const qual = Math.min(1, form.pecasBoas / form.pecasTotais);
      const oeeFinal = disp * perf * qual;

      const dataLocal = {
        disponibilidade: Number((disp * 100).toFixed(1)),
        performance: Number((perf * 100).toFixed(1)),
        qualidade: Number((qual * 100).toFixed(1)),
        oee: Number((oeeFinal * 100).toFixed(1)),
        tempoOperacional,
        refugos: Math.max(0, form.pecasTotais - form.pecasBoas),
        atualizadoEm: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
      };

      setResultado(dataLocal);
      onSalvarDados({ inputs: form, resultado: dataLocal });
    } finally {
      setCarregando(false);
    }
  };

  // Cálculo do círculo SVG (Gauge)
  const raio = 64;
  const circunferencia = 2 * Math.PI * raio;
  const offset = circunferencia - (resultado.oee / 100) * circunferencia;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      
      {/* FORMULÁRIO DE ENTRADA (ESQUERDA) */}
      <form onSubmit={calcularOEE} className="lg:col-span-5 bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-4">
        <div className="flex items-center gap-2 border-b border-slate-100 pb-3 mb-4">
          <Settings className="text-teal-700" size={20} />
          <h3 className="font-bold text-slate-800">Parâmetros da Linha de Produção</h3>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Tempo Planejado (min)</label>
            <input
              type="number"
              name="tempoPlanejado"
              value={form.tempoPlanejado}
              onChange={handleChange}
              min="1"
              required
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:border-teal-600"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Tempo de Parada (min)</label>
            <input
              type="number"
              name="tempoParada"
              value={form.tempoParada}
              onChange={handleChange}
              min="0"
              required
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:border-teal-600"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">Tempo de Ciclo Ideal (segundos/peça)</label>
          <input
            type="number"
            step="0.1"
            name="tempoCicloIdeal"
            value={form.tempoCicloIdeal}
            onChange={handleChange}
            min="0.1"
            required
            className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:border-teal-600"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Total de Peças Produzidas</label>
            <input
              type="number"
              name="pecasTotais"
              value={form.pecasTotais}
              onChange={handleChange}
              min="1"
              required
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:border-teal-600"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Peças Boas (Aprovadas)</label>
            <input
              type="number"
              name="pecasBoas"
              value={form.pecasBoas}
              onChange={handleChange}
              min="0"
              max={form.pecasTotais}
              required
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:border-teal-600"
            />
          </div>
        </div>

        <div className="pt-4 flex gap-3">
          <button
            type="submit"
            disabled={carregando}
            className="flex-1 bg-slate-900 hover:bg-teal-800 text-white font-semibold py-2.5 px-4 rounded-lg text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <Play size={16} />
            {carregando ? 'Calculando...' : 'Calcular e Atualizar Painel'}
          </button>
        </div>
      </form>

      {/* PAINEL DE RESULTADOS E GRÁFICOS (DIREITA) */}
      <div className="lg:col-span-7 bg-white rounded-xl border border-slate-200 p-6 shadow-sm flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-6">
            <h3 className="font-bold text-slate-800">Diagnóstico de Eficiência Global (OEE)</h3>
            <span className="text-xs bg-slate-100 text-slate-600 px-2.5 py-1 rounded-full font-medium">
              Atualizado: {resultado.atualizadoEm}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            {/* GRÁFICO DE MEDIDOR CIRCULAR (GAUGE) */}
            <div className="flex flex-col items-center justify-center">
              <div className="relative w-44 h-44 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90">
                  <circle cx="88" cy="88" r={raio} stroke="#e2e8f0" strokeWidth="14" fill="transparent" />
                  <circle
                    cx="88"
                    cy="88"
                    r={raio}
                    stroke={resultado.oee >= 85 ? '#0d9488' : resultado.oee >= 65 ? '#0f172a' : '#e11d48'}
                    strokeWidth="14"
                    fill="transparent"
                    strokeDasharray={circunferencia}
                    strokeDashoffset={offset}
                    strokeLinecap="round"
                    className="transition-all duration-700"
                  />
                </svg>
                <div className="absolute text-center">
                  <span className="text-3xl font-extrabold text-slate-900 block">{resultado.oee}%</span>
                  <span className="text-xs font-bold text-slate-400 tracking-wider uppercase">OEE GLOBAL</span>
                </div>
              </div>

              <div className="mt-3 flex items-center gap-1.5 text-xs font-semibold">
                {resultado.oee >= 85 ? (
                  <span className="text-teal-700 flex items-center gap-1"><CheckCircle2 size={14}/> Classe Mundial (World Class)</span>
                ) : (
                  <span className="text-amber-600 flex items-center gap-1"><AlertTriangle size={14}/> Oportunidade de Melhoria</span>
                )}
              </div>
            </div>

            {/* BARRAS DE PROGRESSO DOS 3 PILARES */}
            <div className="space-y-5">
              <div>
                <div className="flex justify-between text-xs font-bold mb-1">
                  <span className="text-slate-700">Disponibilidade</span>
                  <span className="text-teal-700">{resultado.disponibilidade}%</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2.5">
                  <div className="bg-slate-900 h-2.5 rounded-full transition-all duration-500" style={{ width: `${resultado.disponibilidade}%` }}></div>
                </div>
                <p className="text-[11px] text-slate-400 mt-1">Tempo operando: {resultado.tempoOperacional} min de {form.tempoPlanejado} min</p>
              </div>

              <div>
                <div className="flex justify-between text-xs font-bold mb-1">
                  <span className="text-slate-700">Performance</span>
                  <span className="text-teal-700">{resultado.performance}%</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2.5">
                  <div className="bg-teal-600 h-2.5 rounded-full transition-all duration-500" style={{ width: `${resultado.performance}%` }}></div>
                </div>
                <p className="text-[11px] text-slate-400 mt-1">Ritmo real vs. ciclo ideal de {form.tempoCicloIdeal}s</p>
              </div>

              <div>
                <div className="flex justify-between text-xs font-bold mb-1">
                  <span className="text-slate-700">Qualidade</span>
                  <span className="text-teal-700">{resultado.qualidade}%</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2.5">
                  <div className="bg-teal-500 h-2.5 rounded-full transition-all duration-500" style={{ width: `${resultado.qualidade}%` }}></div>
                </div>
                <p className="text-[11px] text-slate-400 mt-1">{form.pecasBoas} boas • {resultado.refugos} refugos</p>
              </div>
            </div>
          </div>
        </div>

        {/* RESUMO INFERIOR */}
        <div className="mt-6 pt-4 border-t border-slate-100 grid grid-cols-3 gap-4 text-center">
          <div className="bg-slate-50 p-3 rounded-lg">
            <span className="text-[11px] text-slate-400 block">Tempo Operacional</span>
            <span className="font-bold text-slate-800 text-sm">{resultado.tempoOperacional} min</span>
          </div>
          <div className="bg-slate-50 p-3 rounded-lg">
            <span className="text-[11px] text-slate-400 block">Total Produzido</span>
            <span className="font-bold text-slate-800 text-sm">{form.pecasTotais} un</span>
          </div>
          <div className="bg-slate-50 p-3 rounded-lg">
            <span className="text-[11px] text-slate-400 block">Perda / Refugo</span>
            <span className="font-bold text-rose-600 text-sm">{resultado.refugos} un</span>
          </div>
        </div>
      </div>

    </div>
  );
}