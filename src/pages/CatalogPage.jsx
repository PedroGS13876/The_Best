import React, { useEffect } from 'react';
import { CheckCircle2, ArrowUpRight, Shield } from 'lucide-react';
import { NR_CATALOGS } from '../data/siteData';
import BeforeAfterSlider from '../components/BeforeAfterSlider';

export default function CatalogPage({ normKey, onOpenQuote }) {
  const data = NR_CATALOGS[normKey];

  useEffect(() => {
    if (data) {
      document.title = `${data.title} | The Best Inova Simples`;
    }
  }, [data]);

  if (!data) return null;

  return (
    <div className="pt-28 pb-20">
      {/* Cabeçalho da Norma */}
      <section className="bg-[#111B69] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-4">
          <span className="inline-flex items-center gap-2 bg-white/10 border border-white/15 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-blue-200">
            <Shield className="w-3.5 h-3.5" /> {data.badge}
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold max-w-4xl leading-tight">
            {data.title}
          </h1>
          <p className="text-base sm:text-lg text-blue-100 max-w-3xl leading-relaxed">
            {data.subtitle}
          </p>
        </div>
      </section>

      {/* Etapas de Metodologia (quando disponível, como na NR-12) */}
      {data.steps && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-14">
          <h2 className="text-2xl font-extrabold text-slate-900 mb-6">
            Como funciona nosso processo de adequação
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {data.steps.map((s) => (
              <div key={s.step} className="bg-slate-50 border border-slate-200 rounded-2xl p-6">
                <span className="text-xs font-extrabold text-white bg-[#111B69] px-2.5 py-1 rounded-lg">
                  ETAPA {s.step}
                </span>
                <h3 className="text-lg font-bold text-slate-900 mt-3">{s.title}</h3>
                <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Catálogo de Serviços e Preços Estimados */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-14">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Catálogo de Serviços e Entregáveis
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Selecione o escopo desejado para solicitar uma proposta técnica personalizada.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {data.items.map((item, idx) => (
            <div
              key={idx}
              className="bg-white border border-slate-200 hover:border-[#111B69] rounded-3xl p-7 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-xl font-bold text-slate-900">{item.title}</h3>
                </div>
                <p className="text-sm text-slate-600 mt-2.5 leading-relaxed">{item.description}</p>

                <div className="mt-5 space-y-2">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400">O que entregamos:</p>
                  {item.deliverables.map((del, i) => (
                    <p key={i} className="flex items-center gap-2 text-sm text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-[#111B69] shrink-0" />
                      {del}
                    </p>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <span className="block text-[11px] uppercase tracking-wider text-slate-400 font-semibold">
                    Investimento Estimado
                  </span>
                  <span className="text-sm font-extrabold text-[#111B69]">{item.priceEstimate}</span>
                </div>

                <button
                  onClick={() => onOpenQuote(`${data.badge} - ${item.title}`)}
                  className="bg-[#111B69] hover:bg-[#1E2F97] text-white text-sm font-bold px-4 py-2.5 rounded-xl inline-flex items-center gap-1.5 transition-colors"
                >
                  Solicitar Orçamento
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Antes e Depois específico na página NR-12 */}
      {normKey === 'nr12' && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-16">
          <BeforeAfterSlider />
        </section>
      )}
    </div>
  );
}