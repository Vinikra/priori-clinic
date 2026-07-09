import React from 'react';

export default function Footer() {
  return (
    <footer id="contato" className="bg-surface-container-lowest text-primary font-body-md text-body-md w-full pt-24 pb-8 relative overflow-hidden mt-section-gap border-t border-outline-variant/30">
      <div className="max-w-[1280px] mx-auto px-4 md:px-margin-desktop grid grid-cols-1 md:grid-cols-4 gap-12 z-10 relative">
        {/* Branding & Copyright */}
        <div className="col-span-1 md:col-span-1 flex flex-col justify-between h-full">
          <div className="flex items-center gap-2 text-on-surface font-headline-md font-bold mb-6">
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
              dentistry
            </span>
            Priori Clinic
          </div>
          <p className="text-on-surface-variant font-label-sm mt-auto uppercase tracking-widest">
            Selo de Excelência
          </p>
        </div>

        {/* Localização */}
        <div className="col-span-1 flex flex-col gap-4">
          <h4 className="font-label-sm text-on-surface font-bold mb-2 uppercase tracking-wider">Localização</h4>
          <p className="text-on-surface-variant flex gap-2 items-start">
            <span className="material-symbols-outlined text-[20px] text-primary">location_on</span>
            <span>
              Av. Joaquim de Oliveira, 1034<br />
              Vila Aurora<br />
              Rondonópolis - MT
            </span>
          </p>
        </div>

        {/* Contato */}
        <div className="col-span-1 flex flex-col gap-4">
          <h4 className="font-label-sm text-on-surface font-bold mb-2 uppercase tracking-wider">Contato</h4>
          <a href="https://wa.me/5566992196045?text=Ol%C3%A1%21%20Vim%20pelo%20site%20da%20Priori%20Clinic%20e%20gostaria%20de%20agendar%20uma%20avalia%C3%A7%C3%A3o." target="_blank" rel="noopener noreferrer" className="text-on-surface-variant hover:text-primary transition-colors flex items-center gap-2">
            <span className="material-symbols-outlined text-[20px]">call</span>
            (66) 99219-6045
          </a>
          <a href="https://wa.me/556699241677?text=Ol%C3%A1%21%20Vim%20pelo%20site%20da%20Priori%20Clinic%20e%20gostaria%20de%20agendar%20uma%20avalia%C3%A7%C3%A3o." target="_blank" rel="noopener noreferrer" className="text-on-surface-variant hover:text-primary transition-colors flex items-center gap-2">
            <span className="material-symbols-outlined text-[20px]">call</span>
            (66) 9924-1677
          </a>
        </div>

        {/* Redes Sociais */}
        <div className="col-span-1 flex flex-col gap-4">
          <h4 className="font-label-sm text-on-surface font-bold mb-2 uppercase tracking-wider">Redes Sociais</h4>
          <a href="https://instagram.com/prioriclinic" target="_blank" rel="noopener noreferrer" className="text-on-surface-variant hover:text-primary transition-colors flex items-center gap-2">
            <span className="material-symbols-outlined text-[20px]">photo_camera</span>
            @prioriclinic
          </a>
        </div>
      </div>

      {/* Big Branding Watermark */}
      <div className="font-display-lg text-[100px] md:text-[200px] font-bold opacity-5 absolute bottom-0 left-0 -mb-10 select-none text-on-surface pointer-events-none w-full overflow-hidden whitespace-nowrap z-0">
        PRIORI CLINIC
      </div>
    </footer>
  );
}
