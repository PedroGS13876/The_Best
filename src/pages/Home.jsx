import React from 'react';
import {
  ArrowRight,
  ShieldCheck,
  Cpu,
  Glasses,
  BarChart3,
  Layers,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';
import HeroCanvas from '../components/HeroCanvas';
import BeforeAfterSlider from '../components/BeforeAfterSlider';
import EspacoImagem from '../components/EspacoImagem';

// Troque esses caminhos pelas suas fotos em public/images/ quando quiser exibir direto
const HERO_BG_IMAGE = ''; // ex: '/images/hero-fabrica.jpg'
const RESULTADO_IMAGENS = [
  {
    id: 'home-res-1',
    src: '',
    legenda: 'Resultado em campo: Adequação NR-12 e proteção de máquinas',
    proporcao: 'aspect-[4/3]',
  },
  {
    id: 'home-res-2',
    src: '',
    legenda: 'Resultado em capacitação: Treinamento técnico e simulação VR',
    proporcao: 'aspect-[4/3]',
  },
  {
    id: 'home-res-3',
    src: '',
    legenda: 'Resultado em tecnologia: Sistemas, dashboards e visualização 3D',
    proporcao: 'aspect-[4/3]',
  },
];

export default function Home({ navigate, onOpenQuote }) {
  const handleCardMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  };

  return (
    <div className="bg-[#EEF2FF]/55 text-slate-900">
      {/* HERO COM FOTO DE FUNDO + CAMADA AZUL ESCURA + HEROCANVAS */}
      <section className="relative min-h-[90vh] bg-gradient-to-b from-[#070B28] via-[#0D1554] to-[#111B69] text-white pt-32 pb-20 overflow-hidden flex items-center">
        {HERO_BG_IMAGE && (
          <img
            src={HERO_BG_IMAGE}
            alt="Ambiente industrial e engenharia The Best"
            className="absolute inset-0 w-full h-full object-cover opacity-25 mix-blend-luminosity pointer-events-none"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-[#070B28]/80 via-[#0D1554]/80 to-[#111B69]/90 pointer-events-none" />
        <HeroCanvas />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/15 backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide text-blue-200">
              <Sparkles className="w-3.5 h-3.5 text-blue-300" />
              ENGENHARIA INDUSTRIAL • SEGURANÇA DO TRABALHO • INDÚSTRIA 4.0
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.08]">
              Segurança normativa e{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-blue-200 to-blue-400">
                tecnologia industrial
              </span>{' '}
              em um só parceiro.
            </h1>

            <p className="text-base sm:text-lg text-blue-100/90 max-w-2xl leading-relaxed">
              Da adequação completa em <strong>NR-11, NR-12 e NR-35</strong> ao desenvolvimento de{' '}
              <strong>aplicativos personalizados, dashboards BI e Gêmeos Digitais em VR</strong>.
              Soluções técnicas sob medida para proteger pessoas e escalar resultados.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                onClick={() => onOpenQuote('Diagnóstico Técnico')}
                className="bg-white text-[#111B69] hover:bg-blue-50 font-bold px-6 py-3.5 rounded-xl inline-flex items-center gap-2 shadow-xl transition-all cursor-pointer"
              >
                Solicitar Orçamento Técnico
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => navigate('/projetos')}
                className="bg-white/10 hover:bg-white/15 border border-white/20 text-white font-semibold px-6 py-3.5 rounded-xl transition-all cursor-pointer"
              >
                Ver Projetos e Antes & Depois
              </button>
            </div>
          </div>

          {/* Painel Glassmorphism de Métricas */}
          <div className="lg:col-span-5">
            <div className="bg-white/10 backdrop-blur-xl border border-white/15 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <p className="text-xs uppercase tracking-widest text-blue-200 font-semibold">Indicadores Comprovados</p>
                  <p className="text-lg font-bold text-white mt-0.5">Impacto Real na Operação</p>
                </div>
                <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold">
                  CREA-SP • ART
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/5 rounded-2xl p-4 border border-white/10">
                  <p className="text-3xl font-extrabold text-white">+40</p>
                  <p className="text-xs text-blue-200 mt-1">Empresas atendidas</p>
                </div>
                <div className="bg-white/5 rounded-2xl p-4 border border-white/10">
                  <p className="text-3xl font-extrabold text-white">+50</p>
                  <p className="text-xs text-blue-200 mt-1">Projetos entregues</p>
                </div>
                <div className="bg-white/5 rounded-2xl p-4 border border-white/10">
                  <p className="text-3xl font-extrabold text-white">+350</p>
                  <p className="text-xs text-blue-200 mt-1">Profissionais capacitados</p>
                </div>
                <div className="bg-white/5 rounded-2xl p-4 border border-white/10">
                  <p className="text-3xl font-extrabold text-white">+2.000h</p>
                  <p className="text-xs text-blue-200 mt-1">Horas de treinamento</p>
                </div>
              </div>

              <div className="space-y-2 text-xs text-blue-100">
                <p className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  Catálogos técnicos completos para NR-11, NR-12 e NR-35
                </p>
                <p className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  Engenharia de Produção, Automação, Apps e Realidade Virtual
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MARQUEE CINÉTICO */}
      <div className="bg-[#111B69] text-white py-3.5 border-y border-white/10 overflow-hidden">
        <div className="marquee-track gap-10 text-xs font-bold uppercase tracking-[0.2em]">
          {[...Array(2)].map((_, idx) => (
            <div key={idx} className="flex items-center gap-10 pr-10">
              <span>NR-11 Movimentação de Cargas</span>
              <span>•</span>
              <span>NR-12 Segurança em Máquinas</span>
              <span>•</span>
              <span>NR-35 Trabalho em Altura</span>
              <span>•</span>
              <span>Aplicativos Personalizados</span>
              <span>•</span>
              <span>Dashboards BI & Automação</span>
              <span>•</span>
              <span>Gêmeos Digitais em VR</span>
              <span>•</span>
            </div>
          ))}
        </div>
      </div>

      {/* BENTO GRID DAS ÁREAS PRINCIPAIS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20">
        <div className="max-w-2xl mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-[#111B69] bg-blue-100 px-3 py-1 rounded-full">
            Nossas Especialidades
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#070B28] mt-3">
            Catálogo técnico e soluções sob medida
          </h2>
          <p className="text-slate-600 mt-2">
            Navegue diretamente pela norma regulamentadora ou solução tecnológica que sua operação precisa.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              tag: 'Catálogo NR-11',
              title: 'Talhas, Elevação e Movimentação de Cargas',
              desc: 'Inspeção, adequação, sinalização de carga e capacitação para talhas, pontes rolantes e empilhadeiras.',
              path: '/nr11',
              icon: Layers,
            },
            {
              tag: 'Catálogo NR-12',
              title: 'Segurança em Máquinas e Equipamentos',
              desc: 'Apreciação de riscos, barreiras físicas, sensores de intertravamento, laudos técnicos e ART.',
              path: '/nr12',
              icon: ShieldCheck,
            },
            {
              tag: 'Catálogo NR-35',
              title: 'Trabalho em Altura e Ancoragens',
              desc: 'Linhas de vida, pontos de ancoragem, APR, Permissão de Trabalho e treinamento prático.',
              path: '/nr35',
              icon: ShieldCheck,
            },
          ].map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.path}
                onMouseMove={handleCardMove}
                onClick={() => navigate(card.path)}
                className="spotlight-card cursor-pointer bg-white border border-blue-900/15 hover:border-[#111B69] rounded-3xl p-7 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-[#111B69] text-white flex items-center justify-center mb-5">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#111B69]">{card.tag}</span>
                  <h3 className="text-xl font-bold text-[#070B28] mt-1 group-hover:text-[#111B69] transition-colors">
                    {card.title}
                  </h3>
                  <p className="text-sm text-slate-600 mt-2 leading-relaxed">{card.desc}</p>
                </div>
                <div className="mt-6 pt-4 border-t border-blue-900/10 flex items-center justify-between text-sm font-bold text-[#111B69]">
                  <span>Acessar catálogo {card.path}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            );
          })}
        </div>

        {/* Linha inferior do Bento Grid: Tech & Engenharia */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
          <div
            onMouseMove={handleCardMove}
            onClick={() => navigate('/solucoes')}
            className="spotlight-card cursor-pointer bg-[#111B69] text-white rounded-3xl p-7 shadow-lg hover:shadow-2xl transition-all flex flex-col justify-between"
          >
            <div>
              <Cpu className="w-8 h-8 text-blue-300 mb-4" />
              <span className="text-xs font-bold uppercase tracking-wider text-blue-200">Software & Apps</span>
              <h3 className="text-xl font-bold mt-1">Aplicativos Personalizados</h3>
              <p className="text-sm text-blue-100/85 mt-2">
                Sistemas mobile e web sob medida para OS, checklists, catálogos e gestão operacional.
              </p>
            </div>
            <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-white">
              Explorar soluções <ArrowRight className="w-4 h-4" />
            </span>
          </div>

          <div
            onMouseMove={handleCardMove}
            onClick={() => navigate('/solucoes')}
            className="spotlight-card cursor-pointer bg-[#070B28] text-white rounded-3xl p-7 shadow-lg hover:shadow-2xl transition-all flex flex-col justify-between border border-blue-400/15"
          >
            <div>
              <Glasses className="w-8 h-8 text-blue-400 mb-4" />
              <span className="text-xs font-bold uppercase tracking-wider text-blue-300">Indústria 4.0</span>
              <h3 className="text-xl font-bold mt-1">Gêmeos Digitais em VR</h3>
              <p className="text-sm text-blue-100/80 mt-2">
                Treinamentos imersivos em Realidade Virtual com +40% de engajamento e retenção.
              </p>
            </div>
            <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-blue-300">
              Conhecer treinamentos VR <ArrowRight className="w-4 h-4" />
            </span>
          </div>

          <div
            onMouseMove={handleCardMove}
            onClick={() => navigate('/solucoes')}
            className="spotlight-card cursor-pointer bg-white border border-blue-900/15 hover:border-[#111B69] rounded-3xl p-7 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between"
          >
            <div>
              <BarChart3 className="w-8 h-8 text-[#111B69] mb-4" />
              <span className="text-xs font-bold uppercase tracking-wider text-[#111B69]">Dados & Processos</span>
              <h3 className="text-xl font-bold text-[#070B28] mt-1">Dashboards BI & Engenharia</h3>
              <p className="text-sm text-slate-600 mt-2">
                Indicadores em tempo real, automação de processos, Lean Manufacturing e melhoria contínua.
              </p>
            </div>
            <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#111B69]">
              Ver detalhes <ArrowRight className="w-4 h-4" />
            </span>
          </div>
        </div>

        {/* VITRINE ENXUTA DE RESULTADOS COM IMAGENS */}
        <div className="mt-16 bg-white/90 rounded-3xl border border-blue-900/15 p-7 sm:p-9 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#111B69]">
                Resultados na Prática
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#070B28] mt-1">
                O que entregamos em campo e tecnologia
              </h3>
            </div>
            <button
              onClick={() => navigate('/projetos')}
              className="text-sm font-bold text-[#111B69] hover:underline inline-flex items-center gap-1.5 cursor-pointer"
            >
              Ver todos os projetos <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {RESULTADO_IMAGENS.map((item) => (
              <EspacoImagem
                key={item.id}
                src={item.src}
                legenda={item.legenda}
                proporcao={item.proporcao}
              />
            ))}
          </div>
        </div>
      </section>

      {/* COMPARADOR ANTES E DEPOIS NA HOME */}
      <section className="bg-[#E0E7FF]/55 py-20 border-t border-blue-900/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
          <BeforeAfterSlider />
        </div>
      </section>
    </div>
  );
}