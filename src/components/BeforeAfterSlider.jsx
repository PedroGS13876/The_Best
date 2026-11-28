import React, { useState } from 'react';
import { MoveHorizontal, ShieldCheck, AlertTriangle } from 'lucide-react';

export default function BeforeAfterSlider() {
  const [position, setPosition] = useState(52);

  return (
    <div className="bg-white rounded-3xl border border-slate-200 p-4 sm:p-6 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#111B69] bg-blue-50 px-3 py-1 rounded-full">
            Caso Real • Indústria de Cabos
          </span>
          <h3 className="text-xl font-bold text-slate-900 mt-2">
            Comparativo Visual: Antes e Depois da Adequação NR-12
          </h3>
        </div>
        <span className="text-xs text-slate-500">Arraste o controle central para comparar</span>
      </div>

      {/* Container Interativo (substituir os fundos ilustrados pelas fotos reais da apresentação NR-12 quando desejar) */}
      <div className="relative w-full h-72 sm:h-96 rounded-2xl overflow-hidden select-none border border-slate-200">
        {/* LADO DEPOIS (Fundo completo) */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#111B69] via-[#1a298a] to-slate-900 p-6 sm:p-10 flex flex-col justify-between text-white">
          <div className="flex justify-end">
            <span className="inline-flex items-center gap-1.5 bg-emerald-500 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow">
              <ShieldCheck className="w-4 h-4" /> DEPOIS • ADEQUADO NR-12
            </span>
          </div>
          <div className="max-w-md ml-auto text-right space-y-2">
            <p className="text-lg sm:text-2xl font-bold">
              Enclausuramento Perimetral, Sensores e Laudo ART
            </p>
            <p className="text-xs sm:text-sm text-blue-100">
              Grades físicas normatizadas, intertravamento de segurança, sinalização e operação 100% auditável.
            </p>
          </div>
        </div>

        {/* LADO ANTES (Recortado pela posição do slider) */}
        <div
          className="absolute inset-0 bg-gradient-to-br from-slate-800 via-slate-700 to-zinc-900 p-6 sm:p-10 flex flex-col justify-between text-white"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <div className="flex justify-start">
            <span className="inline-flex items-center gap-1.5 bg-amber-500 text-slate-950 text-xs font-bold px-3 py-1.5 rounded-full shadow">
              <AlertTriangle className="w-4 h-4" /> ANTES • RISCO EXPOSTO
            </span>
          </div>
          <div className="max-w-md space-y-2">
            <p className="text-lg sm:text-2xl font-bold">
              Partes Móveis Expostas e Acesso Livre à Zona de Risco
            </p>
            <p className="text-xs sm:text-sm text-slate-300">
              Ausência de barreiras físicas, vulnerabilidade de aprisionamento/corte e passivo trabalhista.
            </p>
          </div>
        </div>

        {/* Linha divisória e botão */}
        <div
          className="absolute top-0 bottom-0 w-1 bg-white shadow-[0_0_15px_rgba(0,0,0,0.5)] pointer-events-none"
          style={{ left: `${position}%` }}
        >
          <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-white text-[#111B69] shadow-xl flex items-center justify-center border-2 border-[#111B69]">
            <MoveHorizontal className="w-5 h-5" />
          </div>
        </div>

        <input
          type="range"
          min="5"
          max="95"
          value={position}
          onChange={(e) => setPosition(Number(e.target.value))}
          aria-label="Comparar antes e depois"
          className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize"
        />
      </div>
    </div>
  );
}