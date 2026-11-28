import React from 'react';
import { CheckCircle2, ArrowUpRight } from 'lucide-react';
import { PROJECTS_CASES } from '../data/siteData';
import BeforeAfterSlider from '../components/BeforeAfterSlider';

export default function ProjetosPage({ onOpenQuote }) {
  return (
    <div className="pt-28 pb-20">
      <section className="bg-[#111B69] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-4">
          <span className="text-xs font-bold uppercase tracking-wider bg-white/10 px-3.5 py-1 rounded-full text-blue-200">
            Portfólio & Resultados
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold max-w-4xl">
            Projetos Realizados e Resultados na Prática
          </h1>
          <p className="text-blue-100 max-w-3xl text-base sm:text-lg">
            Conheça entregas reais em adequação normativa, engenharia de processos, dashboards estratégicos e treinamentos imersivos.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-14 space-y-12">
        <BeforeAfterSlider />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PROJECTS_CASES.map((proj, i) => (
            <div
              key={i}
              className="bg-white border border-slate-200 rounded-3xl p-7 shadow-sm flex flex-col justify-between"
            >
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#111B69] bg-blue-50 px-3 py-1 rounded-full">
                  {proj.category}
                </span>
                <h2 className="text-xl font-extrabold text-slate-900 mt-3">{proj.title}</h2>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">{proj.summary}</p>
                <div className="mt-4 space-y-1.5">
                  {proj.metrics.map((m, idx) => (
                    <p key={idx} className="flex items-center gap-2 text-sm font-semibold text-slate-800">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      {m}
                    </p>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100">
                <button
                  onClick={() => onOpenQuote(`Projeto similar a: ${proj.title}`)}
                  className="text-sm font-bold text-[#111B69] hover:underline inline-flex items-center gap-1"
                >
                  Quero um projeto semelhante na minha empresa <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}