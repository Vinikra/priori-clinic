export default function Header() {
  return (
    <header className="fixed w-full top-0 z-50 bg-surface/80 backdrop-blur-md border-b border-outline-variant/30 shadow-sm transition-all duration-300">
      <div className="flex justify-between items-center h-20 px-4 md:px-margin-desktop max-w-[1280px] mx-auto">
        {/* Brand */}
        <div className="flex items-center gap-2 text-on-surface font-headline-md text-headline-md font-bold">
          <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
            dentistry
          </span>
          Priori Clinic
        </div>

        {/* Navigation Links (Desktop) */}
        <nav className="hidden md:flex items-center gap-2 bg-surface-container-high/50 p-1 rounded-full border border-outline-variant/20">
          <a className="bg-surface-container-highest text-on-surface font-semibold rounded-full px-4 py-1 font-label-sm text-label-sm transition-transform scale-95 active:scale-90" href="#home">
            Início
          </a>
          <a className="text-on-surface-variant hover:text-primary hover:bg-surface-variant/50 rounded-full transition-all font-label-sm text-label-sm px-4 py-1" href="#sobre">
            Sobre
          </a>
          <a className="text-on-surface-variant hover:text-primary hover:bg-surface-variant/50 rounded-full transition-all font-label-sm text-label-sm px-4 py-1" href="#tecnologias">
            Tecnologias
          </a>
          <a className="text-on-surface-variant hover:text-primary hover:bg-surface-variant/50 rounded-full transition-all font-label-sm text-label-sm px-4 py-1" href="#tratamentos">
            Tratamentos
          </a>
        </nav>

        {/* Trailing Action */}
        <div className="flex items-center gap-2 md:gap-4">
          <a
            className="flex items-center justify-center bg-surface-container-highest text-on-surface font-label-sm text-sm md:text-label-sm font-semibold rounded-full px-4 md:px-6 py-2 hover:bg-surface-variant transition-colors"
            href="https://wa.me/5566992196045?text=Ol%C3%A1%21%20Vim%20pelo%20site%20da%20Priori%20Clinic%20e%20gostaria%20de%20agendar%20uma%20avalia%C3%A7%C3%A3o."
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="md:hidden flex items-center justify-center">
              <span className="material-symbols-outlined text-[20px]">calendar_month</span>
            </span>
            <span className="hidden md:inline">Agendar Consulta</span>
          </a>
        </div>
      </div>
    </header>
  );
}
