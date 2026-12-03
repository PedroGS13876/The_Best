import React from 'react';
import { Smartphone, Box, CheckCircle2, XCircle, ArrowRight, Cpu } from 'lucide-react';
import { CONTEUDO_ROTAS } from '../data/siteContent';
import EspacoImagem from '../components/EspacoImagem';

export default function SolucoesPage({ onOpenQuote }) {
  const apps = CONTEUDO_ROTAS.aplicativos;
  const gemeos = CONTEUDO_ROTAS.gemeosDigitais;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 pt-28 pb-20">
      {/* CABEÇALHO GERAL */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 mb-16">
        <div className="bg-slate-900 text-white rounded-3xl p-8 sm:p-12 shadow-sm">
          <span className="inline-flex items-center gap-2 text-xs font-bold tracking-wider uppercase text-teal-400 bg-white/10 px-3.5 py-1.5 rounded-full mb-5">
            <Cpu size={15} />
            TECNOLOGIA E INDÚSTRIA 4.0
          </span>
          <h1 className="text-2xl sm:text-4xl font-bold leading-tight max-w-3xl">
            Software sob medida e Gêmeos Digitais 3D para decisões rápidas e seguras
          </h1>
          <p className="text-slate-300 text-base sm:text-lg mt-4 max-w-3xl leading-relaxed">
            Eliminamos controles manuais com aplicativos personalizados e transformamos plantas industriais em experiências visuais 3D antes mesmo da obra começar.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button
              onClick={() => onOpenQuote && onOpenQuote('Aplicativos & Sistemas')}
              className="inline-flex items-center gap-2 bg-white text-slate-900 hover:bg-slate-100 font-semibold text-sm px-6 py-3.5 rounded-xl transition-colors cursor-pointer"
            >
              Orçar Aplicativo ou Sistema
              <ArrowRight size={17} />
            </button>
            <button
              onClick={() => onOpenQuote && onOpenQuote('Gêmeos Digitais & Vídeo 3D')}
              className="inline-flex items-center gap-2 bg-white/10 text-white hover:bg-white/20 font-semibold text-sm px-6 py-3.5 rounded-xl transition-colors cursor-pointer"
            >
              Orçar Gêmeo Digital 3D
            </button>
          </div>
        </div>
      </section>

      {/* BLOCO 1: APLICATIVOS E SISTEMAS PERSONALIZADOS */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 mb-20">
        <div className="flex items-center gap-2.5 text-xs font-bold uppercase text-teal-700 mb-2">
          <Smartphone size={16} />
          <span>{apps.badge}</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">{apps.titulo}</h2>
        <p className="text-sm sm:text-base text-slate-600 mt-2 max-w-3xl">{apps.subtitulo}</p>

        {/* O QUE ENTREGAMOS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-8">
          {apps.entregas.map((item, idx) => (
            <div key={idx} className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm">
              <h3 className="font-bold text-base text-slate-900">{item.titulo}</h3>
              <p className="text-sm text-slate-600 mt-2 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* SOLUÇÕES JÁ DESENVOLVIDAS */}
        <div className="bg-white rounded-3xl border border-slate-200/80 p-8 mt-8 shadow-sm">
          <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-5">
            Soluções reais que já desenvolvemos
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {apps.casosReais.map((caso, idx) => (
              <div key={idx} className="bg-slate-50 rounded-2xl p-5 border border-slate-100">
                <h4 className="font-bold text-sm text-slate-900">{caso.titulo}</h4>
                <p className="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed">{caso.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ESPAÇOS DE IMAGEM APPS */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
          {apps.espacosImagem.map((img) => (
            <EspacoImagem key={img.id} src="" legenda={img.legenda} proporcao={img.proporcao} />
          ))}
        </div>
      </section>

      {/* BLOCO 2: GÊMEOS DIGITAIS E VÍDEOS TÉCNICOS INDUSTRIAIS */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center gap-2.5 text-xs font-bold uppercase text-teal-700 mb-2">
          <Box size={16} />
          <span>{gemeos.badge}</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">{gemeos.titulo}</h2>
        <p className="text-sm sm:text-base text-slate-600 mt-2 max-w-3xl">{gemeos.subtitulo}</p>

        {/* 2D TRADICIONAL VS 3D GÊMEO DIGITAL */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
          <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm">
            <h3 className="font-bold text-base text-slate-900 mb-4">Método Tradicional (Plantas 2D)</h3>
            <ul className="space-y-3">
              {gemeos.comparativo.tradicional2D.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-600">
                  <XCircle className="text-rose-500 shrink-0 mt-0.5" size={17} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white rounded-2xl border border-teal-600/40 p-6 shadow-sm">
            <h3 className="font-bold text-base text-slate-900 mb-4">Com Vídeo Técnico e Gêmeo Digital 3D</h3>
            <ul className="space-y-3">
              {gemeos.comparativo.comGemeo3D.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-800 font-medium">
                  <CheckCircle2 className="text-teal-600 shrink-0 mt-0.5" size={17} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* ENTREGÁVEIS 3D */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-8">
          {gemeos.entregas.map((item, idx) => (
            <div key={idx} className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm">
              <h3 className="font-bold text-base text-slate-900">{item.titulo}</h3>
              <p className="text-sm text-slate-600 mt-2 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* ESPAÇOS DE IMAGEM GÊMEOS DIGITAIS */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
          {gemeos.espacosImagem.map((img) => (
            <EspacoImagem key={img.id} src="" legenda={img.legenda} proporcao={img.proporcao} />
          ))}
        </div>
      </section>
    </div>
  );
}