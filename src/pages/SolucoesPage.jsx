import React from 'react';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { TECH_SOLUTIONS } from '../data/siteData';

export default function SolucoesPage({ onOpenQuote }) {
  return (
    <div className="pt-28 pb-20">
      <section className="bg-[#111B69] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-4">
          <span className="text-xs font-bold uppercase tracking-wider bg-white/10 px-3.5 py-1 rounded-full text-blue-200">
            Engenharia & Inovação
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold max-w-4xl">
            Projetos Industriais, Aplicativos, Dashboards BI e Gêmeos Digitais em VR
          </h1>
          <p className="text-blue-100 max-w-3xl text-base sm:text-lg">
            Integramos engenharia de produção com desenvolvimento de software e realidade virtual para digitalizar operações e acelerar decisões.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-14 grid grid-cols-1 md:grid-cols-2 gap-8">
        {TECH_SOLUTIONS.map((sol) => (
          <div
            key={sol.id}
            className="bg-white border border-slate-200 rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between"
          >
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#111B69] bg-blue-50 px-3 py-1 rounded-full">
                {sol.tag}
              </span>
              <h2 className="text-2xl font-extrabold text-slate-900 mt-3">{sol.title}</h2>
              <p className="text-sm text-slate-600 mt-2.5 leading-relaxed">{sol.description}</p>

              <div className="mt-5 space-y-2">
                {sol.examples.map((ex, i) => (
                  <p key={i} className="flex items-start gap-2 text-sm text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-[#111B69] shrink-0 mt-0.5" />
                    <span>{ex}</span>
                  </p>
                ))}
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {sol.stack.map((tech) => (
                  <span
                    key={tech}
                    className="text-xs font-semibold bg-slate-100 text-slate-700 px-2.5 py-1 rounded-lg"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-7 pt-5 border-t border-slate-100">
              <button
                onClick={() => onOpenQuote(sol.title)}
                className="w-full sm:w-auto bg-[#111B69] hover:bg-[#1E2F97] text-white font-bold text-sm px-5 py-3 rounded-xl inline-flex items-center justify-center gap-2 transition-colors"
              >
                Solicitar Proposta para {sol.title}
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}