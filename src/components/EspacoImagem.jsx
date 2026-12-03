import React from 'react';
import { Camera } from 'lucide-react';

export default function EspacoImagem({ src, alt, legenda, proporcao = 'aspect-video' }) {
  if (src) {
    return (
      <figure className="overflow-hidden rounded-2xl border border-blue-900/15 bg-white shadow-sm">
        <div className={`${proporcao} w-full overflow-hidden bg-[#070B28]/5`}>
          <img
            src={src}
            alt={alt || legenda}
            className="w-full h-full object-cover transition-transform duration-300 hover:scale-[1.02]"
          />
        </div>
        {legenda && (
          <figcaption className="px-4 py-2.5 text-xs text-slate-700 bg-blue-50/70 border-t border-blue-900/10">
            {legenda}
          </figcaption>
        )}
      </figure>
    );
  }

  return (
    <div
      className={`${proporcao} w-full rounded-2xl border-2 border-dashed border-blue-900/25 bg-blue-50/50 flex flex-col items-center justify-center p-6 text-center`}
    >
      <div className="w-11 h-11 rounded-xl bg-[#111B69] text-blue-200 flex items-center justify-center mb-3 shadow-xs">
        <Camera size={22} />
      </div>
      <p className="text-sm font-semibold text-[#070B28] max-w-sm">{legenda}</p>
      <span className="text-xs text-slate-600 mt-1">
        Adicione a imagem em <code className="bg-blue-100 text-[#111B69] px-1.5 py-0.5 rounded">public/images/</code>
      </span>
    </div>
  );
}