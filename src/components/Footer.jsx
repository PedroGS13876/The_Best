import React from 'react';
import { MapPin, Phone, Mail, MessageCircle } from 'lucide-react';
import { FaInstagram, FaLinkedin } from 'react-icons/fa';
import LogoTheBest from './LogoTheBest';
import { COMPANY_INFO } from '../data/siteData';

export default function Footer({ navigate, onOpenQuote }) {
  const go = (path) => {
    navigate(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#070B28] text-slate-300 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        <div className="space-y-4">
          <LogoTheBest />
          <p className="text-sm text-slate-400 leading-relaxed">
            Soluções integradas em Engenharia de Produção, Segurança do Trabalho (NR-11, NR-12, NR-35), Aplicativos Personalizados, Dashboards e Gêmeos Digitais em VR.
          </p>
          <div className="flex items-center gap-3 pt-2">
            <a
              href={COMPANY_INFO.instagram}
              target="_blank"
              rel="noreferrer"
              className="p-2.5 rounded-xl bg-white/5 hover:bg-white/15 text-white transition-colors"
              aria-label="Instagram The Best"
            >
              <FaInstagram className="w-5 h-5" />
            </a>
            <a
              href={COMPANY_INFO.linkedin}
              target="_blank"
              rel="noreferrer"
              className="p-2.5 rounded-xl bg-white/5 hover:bg-white/15 text-white transition-colors"
              aria-label="LinkedIn The Best"
            >
              <FaLinkedin className="w-5 h-5" />
            </a>
            <a
              href={`https://wa.me/${COMPANY_INFO.whatsappNumber}`}
              target="_blank"
              rel="noreferrer"
              className="p-2.5 rounded-xl bg-emerald-600/20 hover:bg-emerald-600 text-emerald-400 hover:text-white transition-colors"
              aria-label="WhatsApp The Best"
            >
              <MessageCircle className="w-5 h-5" />
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4">Normas & Catálogos</h4>
          <ul className="space-y-2.5 text-sm">
            <li><button onClick={() => go('/nr11')} className="hover:text-white transition-colors">NR-11 • Talhas e Movimentação</button></li>
            <li><button onClick={() => go('/nr12')} className="hover:text-white transition-colors">NR-12 • Máquinas e Equipamentos</button></li>
            <li><button onClick={() => go('/nr35')} className="hover:text-white transition-colors">NR-35 • Trabalho em Altura</button></li>
            <li><button onClick={() => go('/solucoes')} className="hover:text-white transition-colors">Aplicativos, BI & Gêmeos Digitais</button></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4">Institucional</h4>
          <ul className="space-y-2.5 text-sm">
            <li><button onClick={() => go('/projetos')} className="hover:text-white transition-colors">Projetos e Antes & Depois</button></li>
            <li><button onClick={() => go('/sobre')} className="hover:text-white transition-colors">A Empresa & John Hendriu</button></li>
            <li>
              <button onClick={() => onOpenQuote('Contato pelo Rodapé')} className="hover:text-white transition-colors">
                Solicitar Orçamento
              </button>
            </li>
          </ul>
        </div>

        <div className="space-y-3 text-sm">
          <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4">Contato</h4>
          <p className="font-semibold text-white">{COMPANY_INFO.name}</p>
          <p className="flex items-start gap-2.5 text-slate-400">
            <MapPin className="w-4 h-4 text-blue-400 shrink-0 mt-1" />
            <span>{COMPANY_INFO.address}</span>
          </p>
          <p className="flex items-center gap-2.5">
            <Phone className="w-4 h-4 text-blue-400 shrink-0" />
            <a href={`tel:+${COMPANY_INFO.whatsappNumber}`} className="hover:text-white">{COMPANY_INFO.phoneDisplay}</a>
          </p>
          <p className="flex items-center gap-2.5">
            <Mail className="w-4 h-4 text-blue-400 shrink-0" />
            <a href={`mailto:${COMPANY_INFO.email}`} className="hover:text-white">{COMPANY_INFO.email}</a>
          </p>
        </div>
      </div>

      <div className="border-t border-white/10 py-6 px-4 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} {COMPANY_INFO.name}. Todos os direitos reservados.
      </div>
    </footer>
  );
}