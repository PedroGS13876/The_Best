// src/components/Footer.jsx
import React from 'react';
import { MapPin, Phone, Mail, Building2, ArrowUpRight } from 'lucide-react';
import LogoTheBest from './LogoTheBest';
import { CONTATOS } from '../data/siteContent';

function WhatsAppIcon({ className = 'w-5 h-5' }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M16 2.667C8.636 2.667 2.667 8.636 2.667 16c0 2.353.614 4.65 1.78 6.674L2.56 29.333l6.854-1.797A13.26 13.26 0 0 0 16 29.333c7.364 0 13.333-5.969 13.333-13.333S23.364 2.667 16 2.667Zm7.772 18.855c-.324.912-1.883 1.744-2.617 1.855-.669.102-1.515.145-2.444-.151-.563-.179-1.287-.418-2.212-.816-3.892-1.681-6.433-5.605-6.628-5.865-.195-.26-1.584-2.107-1.584-4.018 0-1.911 1.001-2.851 1.356-3.241.355-.39.775-.487 1.033-.487.258 0 .516.003.742.014.238.012.557-.09.872.665.324.776 1.101 2.687 1.198 2.882.097.195.162.422.032.682-.129.26-.194.422-.388.65-.194.228-.408.509-.583.683-.194.194-.396.405-.17.794.226.389 1.005 1.658 2.157 2.684 1.482 1.321 2.731 1.73 3.12 1.925.389.195.615.162.842-.097.227-.26.971-1.132 1.23-1.521.259-.389.518-.324.874-.195.356.13 2.263 1.067 2.651 1.262.389.195.648.292.745.454.097.162.097.94-.227 1.852Z" />
    </svg>
  );
}

function InstagramIcon({ className = 'w-4 h-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect x="2.5" y="2.5" width="19" height="19" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

export default function Footer({ navigate, onOpenQuote }) {
  const emailContato = 'administrativo@thebestengprod.com.br';
  const instagramHandle = (CONTATOS.instagram || '@thebest.engprod').replace(/^@/, '');
  const instagramHref = `https://www.instagram.com/${instagramHandle}/`;
  const whatsappHref = `https://wa.me/${CONTATOS.whatsappPrincipal}?text=${encodeURIComponent(
    'Olá, The Best! Vim pelo site e gostaria de falar com a equipe técnica.'
  )}`;

  const handleNav = (path) => {
    navigate(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#070B28] text-blue-100 border-t border-blue-400/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* MARCA E RESUMO */}
          <div className="lg:col-span-4 space-y-4">
            <button
              type="button"
              onClick={() => handleNav('/')}
              className="text-left focus:outline-none cursor-pointer"
            >
              <LogoTheBest />
            </button>
            <p className="text-sm text-blue-200/80 leading-relaxed max-w-sm">
              Engenharia industrial, segurança do trabalho, treinamentos técnicos, software sob medida e
              simulação 3D para operações que exigem confiabilidade.
            </p>

            <div className="flex items-center gap-3 pt-1">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp The Best"
                title="WhatsApp"
                className="w-10 h-10 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white flex items-center justify-center shadow-md transition-colors"
              >
                <WhatsAppIcon className="w-5 h-5" />
              </a>

              <a
                href={instagramHref}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram The Best"
                title={CONTATOS.instagram || '@thebest.engprod'}
                className="w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 text-blue-100 hover:text-white flex items-center justify-center transition-colors"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={() => handleNav('/sobre')}
                aria-label="Sobre a empresa"
                title="Sobre a The Best"
                className="w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 text-blue-100 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <Building2 className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* NAVEGAÇÃO PRINCIPAL */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-extrabold uppercase tracking-widest text-blue-300">
              Navegação
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: 'Início', path: '/' },
                { label: 'Treinamentos', path: '/treinamentos' },
                { label: 'Soluções & Tech', path: '/solucoes' },
                { label: 'Cases de Sucesso', path: '/cases-de-sucesso' },
                { label: 'Simule sua fábrica', path: '/simule-sua-fabrica' },
                { label: 'Sobre', path: '/sobre' },
              ].map((link) => (
                <li key={link.path}>
                  <button
                    type="button"
                    onClick={() => handleNav(link.path)}
                    className="text-blue-100/85 hover:text-white transition-colors cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* CONTATO DIRETO */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-extrabold uppercase tracking-widest text-blue-300">
              Contato
            </h3>
            <ul className="space-y-3 text-sm text-blue-100/85">
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-blue-300 shrink-0 mt-0.5" />
                <a
                  href={`mailto:${emailContato}`}
                  className="hover:text-white transition-colors break-all"
                >
                  {emailContato}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-blue-300 shrink-0 mt-0.5" />
                <span>{CONTATOS.telefoneJohn}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-blue-300 shrink-0 mt-0.5" />
                <span>Mogi das Cruzes — SP</span>
              </li>
            </ul>
          </div>

          {/* ATENDIMENTO E ORÇAMENTO */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-extrabold uppercase tracking-widest text-blue-300">
              Orçamento
            </h3>
            <p className="text-xs text-blue-200/80 leading-relaxed">
              Fale com nossa equipe técnica para diagnósticos, treinamentos, software ou simulações.
            </p>
            <button
              type="button"
              onClick={() => onOpenQuote && onOpenQuote('Orçamento Geral')}
              className="w-full inline-flex items-center justify-center gap-1.5 bg-[#111B69] hover:bg-blue-800 border border-blue-400/25 text-white font-semibold text-xs px-4 py-3 rounded-xl transition-all cursor-pointer"
            >
              Solicitar Orçamento
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-blue-200/70">
          <p>© {new Date().getFullYear()} The Best Inova Simples. Todos os direitos reservados.</p>
          <p>{emailContato} • {CONTATOS.site}</p>
        </div>
      </div>
    </footer>
  );
}