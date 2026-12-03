
import React from 'react';
import { CheckCircle2, AlertCircle, ArrowRight, ShieldCheck } from 'lucide-react';
import { CONTEUDO_ROTAS } from '../data/siteContent';
import EspacoImagem from '../components/EspacoImagem';

export default function NormaPage({ normKey, onOpenQuote }) {
  const dados = CONTEUDO_ROTAS[normKey];

  // Impede que uma norma ausente exiba os dados de outra norma.
  if (!dados) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4">
        <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center max-w-lg">
          <h1 className="text-2xl font-bold text-slate-900">
            Conteúdo não encontrado
          </h1>
          <p className="text-slate-600 mt-3">
            Não encontramos o conteúdo cadastrado para a norma {normKey.toUpperCase()}.
            Verifique o cadastro em siteContent.js.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 pt-28 pb-20">

      {/* CABEÇALHO */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 mb-14">
        <div className="bg-slate-900 text-white rounded-3xl p-8 sm:p-12 shadow-sm">
          <span className="inline-flex items-center gap-2 text-xs font-bold tracking-wider uppercase text-teal-400 bg-white/10 px-3.5 py-1.5 rounded-full mb-5">
            <ShieldCheck size={15} />
            {dados.badge}
          </span>

          <h1 className="text-2xl sm:text-4xl font-bold leading-tight max-w-3xl">
            {dados.titulo}
          </h1>

          <p className="text-slate-300 text-base sm:text-lg mt-4 max-w-3xl leading-relaxed">
            {dados.subtitulo}
          </p>

          <div className="mt-8">
            <button
              onClick={() =>
                onOpenQuote &&
                onOpenQuote(`Orçamento ${normKey.toUpperCase()}`)
              }
              className="inline-flex items-center gap-2 bg-white text-slate-900 hover:bg-slate-100 font-semibold text-sm px-6 py-3.5 rounded-xl transition-colors cursor-pointer"
            >
              Solicitar Orçamento Técnico
              <ArrowRight size={17} />
            </button>
          </div>
        </div>
      </section>

      {/* DESAFIOS E SOLUÇÕES */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 mb-14">
        <div className="mb-7">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
            Como resolvemos os riscos da {normKey.toUpperCase()} na sua operação
          </h2>

          <p className="text-sm sm:text-base text-slate-600 mt-1">
            Soluções técnicas, prevenção de riscos e adequação às exigências aplicáveis.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {dados.dorVsSolucao.map((item, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm flex flex-col justify-between"
            >
              <div className="pb-4 border-b border-slate-100">
                <div className="flex items-center gap-2 text-xs font-bold uppercase text-rose-700 mb-2">
                  <AlertCircle size={15} />
                  <span>O Desafio</span>
                </div>

                <p className="text-sm text-slate-700 leading-relaxed">
                  {item.dor}
                </p>
              </div>

              <div className="pt-4">
                <div className="flex items-center gap-2 text-xs font-bold uppercase text-teal-700 mb-2">
                  <CheckCircle2 size={15} />
                  <span>Solução The Best</span>
                </div>

                <p className="text-sm font-medium text-slate-900 leading-relaxed">
                  {item.solucao}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FRENTES DE ATUAÇÃO */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 mb-14">
        <div className="bg-white rounded-3xl border border-slate-200/80 p-8 sm:p-10 shadow-sm">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-2">
            O que entregamos nesta frente
          </h2>

          <p className="text-sm sm:text-base text-slate-600 mb-7">
            Soluções técnicas para prevenção de riscos e segurança operacional.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {dados.frentesAtuacao.map((frente, idx) => (
              <div
                key={idx}
                className="bg-slate-50 rounded-2xl p-5 border border-slate-100"
              >
                <span className="text-xs font-extrabold text-teal-700 bg-teal-50 border border-teal-200 px-2.5 py-1 rounded-lg">
                  0{idx + 1}
                </span>

                <h3 className="font-bold text-base text-slate-900 mt-3">
                  {frente.titulo}
                </h3>

                <p className="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed">
                  {frente.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ESPAÇOS PARA IMAGENS */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-2">
          Atuação prática em campo
        </h2>

        <p className="text-sm sm:text-base text-slate-600 mb-6">
          Adequações técnicas e soluções aplicadas à realidade da operação.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {dados.espacosImagem.map((img) => (
            <EspacoImagem
              key={img.id}
              src=""
              legenda={img.legenda}
              proporcao={img.proporcao}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
