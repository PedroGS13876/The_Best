import React from 'react';
import { Award, Building2, CheckCircle2, ArrowUpRight } from 'lucide-react';
import { JOHN_PROFILE, COMPANY_INFO } from '../data/siteData';

export default function SobrePage({ onOpenQuote }) {
  return (
    <div className="pt-28 pb-20">
      {/* Institucional The Best (Destaque Principal) */}
      <section className="bg-[#111B69] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-5">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider bg-white/10 px-3.5 py-1 rounded-full text-blue-200">
            <Building2 className="w-3.5 h-3.5" /> Nossa História & Propósito
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold max-w-4xl">
            {COMPANY_INFO.name}
          </h1>
          <p className="text-blue-100 max-w-3xl text-base sm:text-lg leading-relaxed">
            Nascemos com o propósito de conectar engenharia, segurança do trabalho e tecnologia para transformar ambientes industriais e corporativos em operações mais seguras, eficientes e sustentáveis.
          </p>
        </div>
      </section>

      {/* Pilares da Empresa */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-14 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-slate-50 border border-slate-200 rounded-3xl p-7">
          <h2 className="text-lg font-extrabold text-[#111B69]">Engenharia Aplicada</h2>
          <p className="text-sm text-slate-600 mt-2 leading-relaxed">
            Soluções práticas fundamentadas nas Normas Regulamentadoras (NR-11, NR-12, NR-35) e na Engenharia de Produção, com emissão de laudos e ART.
          </p>
        </div>
        <div className="bg-slate-50 border border-slate-200 rounded-3xl p-7">
          <h2 className="text-lg font-extrabold text-[#111B69]">Tecnologia & Dados</h2>
          <p className="text-sm text-slate-600 mt-2 leading-relaxed">
            Aplicativos personalizados, dashboards em tempo real e Gêmeos Digitais em Realidade Virtual para modernizar treinamentos e processos.
          </p>
        </div>
        <div className="bg-slate-50 border border-slate-200 rounded-3xl p-7">
          <h2 className="text-lg font-extrabold text-[#111B69]">Foco em Resultado</h2>
          <p className="text-sm text-slate-600 mt-2 leading-relaxed">
            Segurança é produtividade: reduzimos riscos, afastamentos e gargalos operacionais sem engessar a rotina da sua equipe.
          </p>
        </div>
      </section>

      {/* Seção sobre o Fundador: John Hendriu Soares Reis */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-16">
        <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-10 shadow-sm space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-4">
              {/* Espaço reservado para foto real do John */}
              <div className="aspect-square rounded-3xl bg-gradient-to-br from-[#111B69] to-[#070B28] text-white p-8 flex flex-col justify-end border border-slate-200">
                <span className="text-xs uppercase tracking-widest text-blue-300 font-bold">Fundador</span>
                <p className="text-2xl font-extrabold mt-1">{JOHN_PROFILE.name}</p>
                <p className="text-xs text-blue-100 mt-1">Engenheiro de Produção • CREA-SP</p>
              </div>
            </div>

            <div className="lg:col-span-8 space-y-4">
              <span className="text-xs font-bold uppercase tracking-wider text-[#111B69] bg-blue-50 px-3 py-1 rounded-full">
                Liderança Técnica
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                {JOHN_PROFILE.name}
              </h2>
              <p className="text-sm font-semibold text-[#111B69]">{JOHN_PROFILE.role}</p>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">{JOHN_PROFILE.bio}</p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                {JOHN_PROFILE.highlights.map((h) => (
                  <div key={h} className="bg-slate-50 border border-slate-200 rounded-2xl p-3.5 text-center">
                    <p className="text-sm font-extrabold text-[#111B69]">{h}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Linha do Tempo */}
          <div>
            <h3 className="text-xl font-extrabold text-slate-900 mb-5">Trajetória Profissional e Acadêmica</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {JOHN_PROFILE.timeline.map((item) => (
                <div key={item.year + item.title} className="border border-slate-200 rounded-2xl p-5">
                  <span className="text-xs font-extrabold text-[#111B69] bg-blue-50 px-2.5 py-1 rounded-md">
                    {item.year}
                  </span>
                  <h4 className="font-bold text-slate-900 mt-2.5">{item.title}</h4>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Premiações */}
          <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200">
            <h3 className="text-base font-extrabold text-slate-900 flex items-center gap-2 mb-3">
              <Award className="w-5 h-5 text-[#111B69]" /> Reconhecimentos e Premiações
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {JOHN_PROFILE.awards.map((award) => (
                <p key={award} className="flex items-center gap-2 text-sm text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-[#111B69] shrink-0" />
                  {award}
                </p>
              ))}
            </div>
          </div>

          <div className="flex justify-end">
            <button
              onClick={() => onOpenQuote('Conversa com a Engenharia The Best')}
              className="bg-[#111B69] hover:bg-[#1E2F97] text-white font-bold text-sm px-6 py-3.5 rounded-xl inline-flex items-center gap-2"
            >
              Falar com nossa equipe <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}