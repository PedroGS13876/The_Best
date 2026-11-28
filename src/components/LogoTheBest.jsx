import React from 'react';

export default function LogoTheBest({ darkText = false, className = "" }) {
  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <div className="w-10 h-10 rounded-xl bg-[#111B69] border border-white/15 flex items-center justify-center shadow-lg shrink-0">
        <svg viewBox="0 0 64 64" className="w-7 h-7" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Capacete branco */}
          <path
            d="M14 33C14 23.0589 22.0589 15 32 15C41.9411 15 50 23.0589 50 33H14Z"
            fill="#FFFFFF"
          />
          <rect x="29" y="11" width="6" height="9" rx="2" fill="#FFFFFF" />
          <path d="M11 33H53C53 35.2 51.2 37 49 37H15C12.8 37 11 35.2 11 33Z" fill="#FFFFFF" />
          {/* Círculo central e seta diagonal */}
          <circle cx="32" cy="26" r="6" fill="#111B69" />
          <path
            d="M29.5 28.5L34.5 23.5M34.5 23.5H30.5M34.5 23.5V27.5"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Engrenagem inferior prata */}
          <path
            d="M17 39H47L45.5 44L49 46.5L46 51.5L42 49.5L39 52.5L39.5 56.5H33.5L32.5 52.5H31.5L30.5 56.5H24.5L25 52.5L22 49.5L18 51.5L15 46.5L18.5 44L17 39Z"
            fill="#CBD5E1"
          />
          <circle cx="32" cy="43" r="5" fill="#111B69" />
        </svg>
      </div>
      <div className="flex flex-col leading-none">
        <span className={`font-extrabold tracking-tight text-lg ${darkText ? 'text-[#111B69]' : 'text-white'}`}>
          THE BEST
        </span>
        <span className={`text-[10px] font-semibold tracking-[0.18em] uppercase mt-0.5 ${darkText ? 'text-slate-500' : 'text-blue-200'}`}>
          Inova Simples
        </span>
      </div>
    </div>
  );
}