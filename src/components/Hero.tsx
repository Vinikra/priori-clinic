export default function Hero() {
  return (
    <section id="home" className="relative w-full h-[100dvh] md:h-[921px] min-h-[600px] flex items-center justify-center p-2 md:p-8 mt-16 md:mt-20">
      {/* Background Image with Overlay */}
      <div className="absolute inset-2 md:inset-4 rounded-2xl md:rounded-[32px] overflow-hidden">
        <div className="absolute inset-0 bg-black/60 md:bg-black/50 z-10"></div>
        {/* Usando uma foto placeholder, idealmente a foto da clínica ou de sorriso premium */}
        <div
          className="bg-cover bg-center bg-no-repeat w-full h-full absolute inset-0"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1606811841689-23dfddce3e95?ixlib=rb-4.0.3&auto=format&fit=crop&w=2560&q=80')" }}
        ></div>
      </div>

      {/* Hero Content Container */}
      <div className="relative z-20 w-full max-w-[1280px] mx-auto flex flex-col md:flex-row justify-center md:justify-between h-full py-8 md:py-24 px-6 md:px-margin-desktop">
        {/* Left Column: Typography & CTA */}
        <div className="flex flex-col justify-center max-w-2xl text-white mt-10 md:mt-0">
          <h1 className="font-display-lg text-[40px] md:text-[80px] leading-tight mb-4 md:mb-6">
            A Odontologia<br />
            <span className="font-light">Elevada à Arte.</span>
          </h1>
          <p className="font-body-lg text-[16px] md:text-[18px] text-white/90 mb-8 md:mb-10 max-w-md">
            Uma experiência singular de saúde e estética. Unimos a precisão da tecnologia israelense ao conforto absoluto para resultados extraordinários em Rondonópolis.
          </p>

          <div className="flex items-center">
            <a
              href="https://wa.me/5566992196045?text=Ol%C3%A1%21%20Vim%20pelo%20site%20da%20Priori%20Clinic%20e%20gostaria%20de%20agendar%20uma%20avalia%C3%A7%C3%A3o."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 bg-white text-on-surface font-label-sm text-sm md:text-label-sm font-bold rounded-full pl-6 pr-2 py-2 hover:bg-surface-container-low transition-colors shadow-lg group"
            >
              Agendar Avaliação
              <span className="bg-primary-container text-on-primary-container rounded-full p-2 flex items-center justify-center group-hover:scale-105 transition-transform">
                <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
              </span>
            </a>
          </div>

          {/* Mini Highlight Card - Oculto no mobile para focar na conversão */}
          <div className="hidden md:flex mt-12 glass-panel rounded-2xl p-4 max-w-[320px] flex-col gap-3">
            <div className="relative h-32 rounded-lg overflow-hidden">
              <div
                className="bg-cover bg-center w-full h-full"
                style={{ backgroundImage: "url('https://images.unsplash.com/photo-1598256989800-fea5ce5146f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80')" }}
              ></div>
              <button className="absolute inset-0 m-auto w-10 h-10 bg-white/30 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/50 transition-colors">
                <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>play_arrow</span>
              </button>
            </div>
            <p className="font-body-md text-white/90 leading-snug">
              Laser LiteTouch™: Tratamentos silenciosos, ágeis e, na maioria dos casos, sem anestesia.
            </p>
          </div>
        </div>

        {/* Right Column: Quick Links & Pagination */}
        <div className="flex flex-col justify-end items-end mt-auto pb-4 md:pb-8 w-full md:w-auto">
          {/* Service Pills - Ocultos em telas muito pequenas */}
          <div className="hidden lg:flex flex-wrap justify-end gap-3 mb-16 max-w-md">
            <span className="glass-panel text-white px-6 py-2 rounded-full font-label-sm text-label-sm">Laser LiteTouch</span>
            <span className="glass-panel text-white px-6 py-2 rounded-full font-label-sm text-label-sm">Escaneamento iTero</span>
            <span className="glass-panel text-white px-6 py-2 rounded-full font-label-sm text-label-sm">Câmera Intraoral</span>
            <span className="glass-panel text-white px-6 py-2 rounded-full font-label-sm text-label-sm">Ortodontia</span>
            <span className="glass-panel text-white px-6 py-2 rounded-full font-label-sm text-label-sm">Ortopedia Funcional dos Maxilares</span>
          </div>

          {/* Bottom Nav Line */}
          <div className="w-full flex items-center justify-between text-white/80 font-label-sm text-xs md:text-label-sm border-t border-white/20 pt-4 md:pt-6 gap-2 md:gap-8">
            <div className="w-1/2 md:w-1/3 text-left">Seu Sorriso, Nossa Ciência</div>
            <div className="w-1/2 md:w-1/3 text-right md:text-center ml-auto flex items-center justify-end md:justify-center gap-1 md:gap-2">
              <span className="material-symbols-outlined text-[16px] md:text-[24px]">south</span> Scroll
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
