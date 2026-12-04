import React from 'react';
import { CheckCircle2, AlertCircle, ArrowRight, ShieldCheck } from 'lucide-react';
import { CONTEUDO_ROTAS, CONTATOS } from '../data/siteContent';
import EspacoImagem from '../components/EspacoImagem';

export default function Nr1Page() {
  const dados = CONTEUDO_ROTAS.nr1;
  const whatsappUrl = `https://wa.me/${CONTATOS.whatsappPrincipal}?text=${encodeURIComponent(
    'Olá! Gostaria de saber mais sobre a adequação à NR-1 e gestão de riscos psicossociais.'
  )}`;

  return (
    <div className="min-h-screen bg-[#EEF2FF]/60 text-slate-800 pt-28 pb-20">
      {/* CABEÇALHO */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 mb-14">
        <div className="bg-gradient-to-br from-[#070B28] via-[#111B69] to-[#172554] text-white rounded-3xl p-8 sm:p-12 shadow-lg border border-blue-400/15">
          <span className="inline-flex items-center gap-2 text-xs font-bold tracking-wider uppercase text-blue-200 bg-white/10 border border-white/15 px-3.5 py-1.5 rounded-full mb-5">
            <ShieldCheck size={15} />
            {dados.badge}
          </span>
          <h1 className="text-2xl sm:text-4xl font-bold leading-tight max-w-3xl">
            {dados.titulo}
          </h1>
          <p className="text-blue-100/90 text-base sm:text-lg mt-4 max-w-3xl leading-relaxed">
            {dados.subtitulo}
          </p>
          <div className="mt-8">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-white text-[#111B69] hover:bg-blue-50 font-semibold text-sm px-6 py-3.5 rounded-xl transition-colors shadow-sm"
            >
              Solicitar Diagnóstico NR-1
              <ArrowRight size={17} />
            </a>
          </div>
        </div>
      </section>

      {/* DOR DO CLIENTE VS COMO RESOLVEMOS */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 mb-16">
        <div className="mb-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[#070B28]">
            Como resolvemos os desafios da NR-1 na sua empresa
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-1">
            Segurança jurídica para a empresa e cuidado real com as pessoas.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {dados.dorVsSolucao.map((item, idx) => (
            <div key={idx} className="bg-white rounded-2xl border border-blue-900/15 p-6 shadow-sm flex flex-col justify-between">
              <div className="pb-4 border-b border-blue-900/10">
                <div className="flex items-center gap-2 text-xs font-bold uppercase text-rose-700 mb-2">
                  <AlertCircle size={15} />
                  <span>O Problema</span>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed">{item.dor}</p>
              </div>

              <div className="pt-4">
                <div className="flex items-center gap-2 text-xs font-bold uppercase text-[#111B69] mb-2">
                  <CheckCircle2 size={15} className="text-blue-600" />
                  <span>Solução The Best</span>
                </div>
                <p className="text-sm font-medium text-[#070B28] leading-relaxed">{item.solucao}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* METODOLOGIA EM 5 PASSOS */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 mb-16">
        <div className="bg-white rounded-3xl border border-blue-900/15 p-8 sm:p-10 shadow-sm">
          <h2 className="text-xl sm:text-2xl font-bold text-[#070B28] mb-2">
            Nosso processo completo e contínuo
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mb-8">
            Acompanhamos todo o ciclo exigido pelo GRO/PGR com metodologia validada.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {dados.etapas.map((etapa) => (
              <div key={etapa.numero} className="bg-blue-50/60 rounded-2xl p-5 border border-blue-900/10">
                <span className="text-xs font-extrabold text-[#111B69] bg-blue-100 border border-blue-200 px-2.5 py-1 rounded-lg">
                  {etapa.numero}
                </span>
                <h3 className="font-bold text-base text-[#070B28] mt-3">{etapa.titulo}</h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed">{etapa.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ESPAÇOS ESTRATÉGICOS PARA IMAGENS */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6">
        <h2 className="text-xl sm:text-2xl font-bold text-[#070B28] mb-2">
          Na prática: capacitação e indicadores
        </h2>
        <p className="text-sm sm:text-base text-slate-600 mb-6">
          Registros das nossas ações presenciais e do painel de acompanhamento.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {dados.espacosImagem.map((img) => (
            <EspacoImagem
              key={img.id}
              src={img.src || ''}
              legenda={img.legenda}
              proporcao={img.proporcao}
            />
          ))}
        </div>
      </section>
    </div>
  );
}