// src/pages/TreinamentosPage.jsx
import React, { useMemo, useState } from 'react';
import {
  Search,
  ChevronDown,
  ShieldCheck,
  AlertCircle,
  CheckCircle2,
  ArrowRight,
  X,
} from 'lucide-react';
import { CONTEUDO_ROTAS } from '../data/siteContent';
import EspacoImagem from '../components/EspacoImagem';

const NORMAS_LISTA = [
  { key: 'nr11', codigo: 'NR-11', nome: 'Movimentação de Cargas e Equipamentos' },
  { key: 'nr12', codigo: 'NR-12', nome: 'Segurança em Máquinas e Equipamentos' },
  { key: 'nr35', codigo: 'NR-35', nome: 'Trabalho em Altura e Ancoragens' },
  { key: 'nr1', codigo: 'NR-1', nome: 'Gestão de Riscos Psicossociais e GRO/PGR' },
];

export default function TreinamentosPage({ onOpenQuote }) {
  const [busca, setBusca] = useState('');
  const [normaDestaque, setNormaDestaque] = useState('');
  const [abertos, setAbertos] = useState({});

  const toggleItem = (key) => {
    setAbertos((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const normasFiltradas = useMemo(() => {
    const termo = busca.trim().toLowerCase();
    return NORMAS_LISTA.filter((item) => {
      const dados = CONTEUDO_ROTAS[item.key];
      if (!dados) return false;
      if (!termo) return true;

      const textoBase = [
        item.codigo,
        item.nome,
        dados.badge,
        dados.titulo,
        dados.subtitulo,
        ...(dados.dorVsSolucao || []).flatMap((d) => [d.dor, d.solucao]),
        ...(dados.frentesAtuacao || []).flatMap((f) => [f.titulo, f.desc]),
        ...(dados.etapas || []).flatMap((e) => [e.titulo, e.desc]),
      ]
        .join(' ')
        .toLowerCase();

      return textoBase.includes(termo);
    });
  }, [busca]);

  const selecionarAtalhoRapido = (key) => {
    setNormaDestaque(key);
    const el = document.getElementById(`norma-${key}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <div className="min-h-screen bg-[#EEF2FF]/65 text-slate-800 pt-28 pb-20">
      {/* CABEÇALHO */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 mb-10">
        <div className="bg-gradient-to-br from-[#070B28] via-[#111B69] to-[#172554] text-white rounded-3xl p-8 sm:p-12 shadow-lg border border-blue-400/15">
          <span className="inline-flex items-center gap-2 text-xs font-bold tracking-wider uppercase text-blue-200 bg-white/10 border border-white/15 px-3.5 py-1.5 rounded-full mb-5">
            <ShieldCheck size={15} />
            CAPACITAÇÃO TÉCNICA E ADEQUAÇÃO NORMATIVA
          </span>

          <h1 className="text-2xl sm:text-4xl font-bold leading-tight max-w-3xl">
            Treinamentos e normas regulamentadoras em um só lugar
          </h1>

          <p className="text-blue-100/90 text-base sm:text-lg mt-4 max-w-3xl leading-relaxed">
            Consulte os requisitos, frentes práticas e soluções de <strong>NR-11, NR-12, NR-35 e NR-1</strong>.
            Use a busca ou clique na setinha da norma para expandir os detalhes.
          </p>

          {/* BARRA DE PESQUISA */}
          <div className="mt-7 max-w-2xl">
            <div className="relative flex items-center">
              <Search className="w-5 h-5 text-blue-200 absolute left-4 pointer-events-none" />
              <input
                type="text"
                value={busca}
                onChange={(e) => setBusca(e.target.value)}
                placeholder="Buscar por NR-11, empilhadeira, NR-12, altura, NR-35, psicossocial..."
                className="w-full bg-white/12 hover:bg-white/15 focus:bg-white text-white focus:text-slate-900 placeholder:text-blue-200/80 focus:placeholder:text-slate-400 border border-white/20 rounded-2xl pl-12 pr-10 py-3.5 text-sm outline-none transition-all"
              />
              {busca && (
                <button
                  type="button"
                  onClick={() => setBusca('')}
                  aria-label="Limpar busca"
                  className="absolute right-3.5 text-blue-200 hover:text-white focus:text-slate-700 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* ATALHOS RÁPIDOS DE NORMA */}
            <div className="flex flex-wrap gap-2 mt-4">
              {NORMAS_LISTA.map((item) => {
                const ativa = normaDestaque === item.key;
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => selecionarAtalhoRapido(item.key)}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      ativa
                        ? 'bg-white text-[#111B69] shadow-sm'
                        : 'bg-white/10 text-blue-100 hover:bg-white/20 border border-white/10'
                    }`}
                  >
                    {item.codigo} • {item.nome.split(' ')[0]}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* LISTA EXPANSÍVEL DE NORMAS (FECHADA POR PADRÃO) */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 space-y-5">
        {normasFiltradas.length === 0 ? (
          <div className="bg-white rounded-3xl border border-blue-900/15 p-10 text-center shadow-sm">
            <p className="text-base font-bold text-[#070B28]">
              Nenhum treinamento encontrado para "{busca}".
            </p>
            <p className="text-sm text-slate-600 mt-1">
              Tente buscar por NR-11, NR-12, NR-35, NR-1, empilhadeira ou altura.
            </p>
            <button
              type="button"
              onClick={() => setBusca('')}
              className="mt-4 inline-flex items-center gap-2 bg-[#111B69] text-white text-sm font-semibold px-5 py-2.5 rounded-xl hover:bg-[#070B28] transition-colors cursor-pointer"
            >
              Mostrar todas as normas
            </button>
          </div>
        ) : (
          normasFiltradas.map((item) => {
            const dados = CONTEUDO_ROTAS[item.key];
            const estaAberta = !!abertos[item.key];

            return (
              <article
                key={item.key}
                id={`norma-${item.key}`}
                className={`bg-white rounded-3xl border transition-all shadow-sm overflow-hidden scroll-mt-28 ${
                  normaDestaque === item.key ? 'border-[#111B69] ring-2 ring-[#111B69]/15' : 'border-blue-900/15'
                }`}
              >
                {/* CABEÇALHO COMPACTO COM SETINHA À DIREITA */}
                <div className="p-6 sm:p-7 flex items-center justify-between gap-4">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-extrabold uppercase tracking-wider bg-[#111B69] text-white px-3 py-1 rounded-lg">
                        {item.codigo}
                      </span>
                      <span className="text-xs font-bold uppercase tracking-wide text-[#111B69]">
                        {dados.badge}
                      </span>
                    </div>
                    <h2 className="text-xl sm:text-2xl font-bold text-[#070B28]">
                      {dados.titulo}
                    </h2>
                    <p className="text-sm text-slate-600 max-w-3xl">
                      {dados.subtitulo}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleItem(item.key)}
                    aria-label={estaAberta ? `Recolher ${item.codigo}` : `Expandir ${item.codigo}`}
                    className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
                      estaAberta
                        ? 'bg-[#111B69] border-[#111B69] text-white'
                        : 'bg-blue-50 border-blue-900/15 text-[#111B69] hover:bg-blue-100'
                    }`}
                  >
                    <ChevronDown
                      className={`w-5 h-5 transition-transform duration-200 ${
                        estaAberta ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                </div>

                {/* CONTEÚDO EXPANSÍVEL */}
                {estaAberta && (
                  <div className="px-6 sm:px-8 pb-8 pt-4 border-t border-blue-900/10 space-y-8">
                    {dados.dorVsSolucao && (
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                        {dados.dorVsSolucao.map((bloco, idx) => (
                          <div
                            key={idx}
                            className="bg-blue-50/45 rounded-2xl border border-blue-900/10 p-5 flex flex-col justify-between"
                          >
                            <div className="pb-3.5 border-b border-blue-900/10">
                              <div className="flex items-center gap-2 text-xs font-bold uppercase text-rose-700 mb-1.5">
                                <AlertCircle size={14} />
                                <span>Desafio</span>
                              </div>
                              <p className="text-sm text-slate-700 leading-relaxed">{bloco.dor}</p>
                            </div>
                            <div className="pt-3.5">
                              <div className="flex items-center gap-2 text-xs font-bold uppercase text-[#111B69] mb-1.5">
                                <CheckCircle2 size={14} className="text-blue-600" />
                                <span>Solução The Best</span>
                              </div>
                              <p className="text-sm font-semibold text-[#070B28] leading-relaxed">
                                {bloco.solucao}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {dados.frentesAtuacao && (
                      <div>
                        <h3 className="text-base font-bold text-[#070B28] mb-4">
                          O que entregamos em {item.codigo}
                        </h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                          {dados.frentesAtuacao.map((frente, idx) => (
                            <div
                              key={idx}
                              className="bg-blue-50/70 rounded-2xl p-4 border border-blue-900/10"
                            >
                              <span className="text-xs font-extrabold text-[#111B69]">
                                0{idx + 1}
                              </span>
                              <h4 className="font-bold text-sm text-[#070B28] mt-1">
                                {frente.titulo}
                              </h4>
                              <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                                {frente.desc}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {dados.etapas && (
                      <div>
                        <h3 className="text-base font-bold text-[#070B28] mb-4">
                          Etapas do processo ({item.codigo})
                        </h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                          {dados.etapas.map((etapa) => (
                            <div
                              key={etapa.numero}
                              className="bg-blue-50/70 rounded-2xl p-4 border border-blue-900/10"
                            >
                              <span className="text-xs font-extrabold text-[#111B69]">
                                {etapa.numero}
                              </span>
                              <h4 className="font-bold text-sm text-[#070B28] mt-1">
                                {etapa.titulo}
                              </h4>
                              <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                                {etapa.desc}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {dados.espacosImagem && dados.espacosImagem.length > 0 && (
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
                    )}

                    <div className="pt-2 flex justify-end">
                      <button
                        type="button"
                        onClick={() => onOpenQuote && onOpenQuote(`Treinamento / Adequação ${item.codigo}`)}
                        className="inline-flex items-center gap-2 bg-[#111B69] hover:bg-[#070B28] text-white font-semibold text-sm px-5 py-3 rounded-xl transition-colors cursor-pointer"
                      >
                        Solicitar proposta para {item.codigo}
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}
              </article>
            );
          })
        )}
      </section>
    </div>
  );
}