import React from 'react';
import { FolderCheck, ArrowRight } from 'lucide-react';
import { CONTEUDO_ROTAS } from '../data/siteContent';
import EspacoImagem from '../components/EspacoImagem';

export default function ProjetosPage({ onOpenQuote }) {
  const dados = CONTEUDO_ROTAS.projetos;

  return (
    <div className="min-h-screen bg-[#EEF2FF]/60 text-slate-800 pt-28 pb-20">
      {/* CABEÇALHO */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 mb-14">
        <div className="bg-gradient-to-br from-[#070B28] via-[#111B69] to-[#172554] text-white rounded-3xl p-8 sm:p-12 shadow-lg border border-blue-400/15">
          <span className="inline-flex items-center gap-2 text-xs font-bold tracking-wider uppercase text-blue-200 bg-white/10 border border-white/15 px-3.5 py-1.5 rounded-full mb-5">
            <FolderCheck size={15} />
            {dados.badge}
          </span>
          <h1 className="text-2xl sm:text-4xl font-bold leading-tight max-w-3xl">
            {dados.titulo}
          </h1>
          <p className="text-blue-100/90 text-base sm:text-lg mt-4 max-w-3xl leading-relaxed">
            {dados.subtitulo}
          </p>
          <div className="mt-8">
            <button
              onClick={() => onOpenQuote && onOpenQuote('Novo Projeto')}
              className="inline-flex items-center gap-2 bg-white text-[#111B69] hover:bg-blue-50 font-semibold text-sm px-6 py-3.5 rounded-xl transition-colors cursor-pointer shadow-sm"
            >
              Falar sobre meu Projeto
              <ArrowRight size={17} />
            </button>
          </div>
        </div>
      </section>

      {/* CASOS DE SUCESSO */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 mb-14">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {dados.casos.map((caso, idx) => (
            <div key={idx} className="bg-white rounded-3xl border border-blue-900/15 p-7 shadow-sm flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold uppercase tracking-wide text-[#111B69]">
                  {caso.categoria}
                </span>
                <h2 className="text-lg sm:text-xl font-bold text-[#070B28] mt-1.5 mb-4">
                  {caso.titulo}
                </h2>

                <div className="space-y-3 text-sm">
                  <div className="bg-blue-50/60 p-3.5 rounded-xl border border-blue-900/10">
                    <span className="font-bold text-[#070B28] block text-xs uppercase mb-1">Desafio</span>
                    <p className="text-slate-600">{caso.problema}</p>
                  </div>
                  <div className="bg-blue-50/60 p-3.5 rounded-xl border border-blue-900/10">
                    <span className="font-bold text-[#070B28] block text-xs uppercase mb-1">O que fizemos</span>
                    <p className="text-slate-600">{caso.solucao}</p>
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-3.5 border-t border-blue-900/10 text-sm font-semibold text-[#111B69]">
                Resultado: {caso.resultado}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* GALERIA DE FOTOS ESTRATÉGICAS */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6">
        <h2 className="text-xl sm:text-2xl font-bold text-[#070B28] mb-2">
          Registros de entregas e campo
        </h2>
        <p className="text-sm sm:text-base text-slate-600 mb-6">
          Antes e depois de adequações, treinamentos práticos e sistemas implantados.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {dados.espacosImagem.map((img) => (
            <EspacoImagem key={img.id} src={img.src || ''} legenda={img.legenda} proporcao={img.proporcao} />
          ))}
        </div>
      </section>
    </div>
  );
}