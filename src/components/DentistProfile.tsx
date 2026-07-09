export default function DentistProfile() {
  return (
    <section id="sobre" className="w-full max-w-[1280px] mx-auto px-4 md:px-margin-desktop py-12 md:py-24 mb-16 md:mb-24">
      <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12 bg-surface-container-low rounded-3xl p-6 md:p-12">
        <div className="w-full md:w-1/2 flex justify-center">
          {/* Espaço para a foto da dentista */}
          <div className="relative w-56 h-56 md:w-96 md:h-96 rounded-full overflow-hidden border-8 border-surface-container-lowest shadow-xl">
            <img 
              src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
              alt="Cirurgiã Dentista" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>
        
        <div className="w-full md:w-1/2 flex flex-col gap-6">
          <div className="flex items-center gap-2 text-primary font-label-sm tracking-wider uppercase font-bold">
            <span className="material-symbols-outlined text-[20px]">verified</span>
            Direção Clínica
          </div>
          <h2 className="font-headline-lg text-[32px] md:text-[40px] text-on-surface leading-tight">
            Excelência & <br />Precisão Técnica
          </h2>
          <p className="font-body-lg text-on-surface-variant">
            Com formação de ponta e especialização contínua, nossa cirurgiã é habilitada em procedimentos a laser pelo renomado <strong>Hospital Israelita Albert Einstein</strong>, trazendo para Rondonópolis os protocolos mais avançados e seguros da odontologia mundial.
          </p>
          <div className="flex flex-col gap-4 mt-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center">
                <span className="material-symbols-outlined">health_and_safety</span>
              </div>
              <span className="font-headline-md text-[18px] text-on-surface">Ortodontia Premium</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center">
                <span className="material-symbols-outlined">face</span>
              </div>
              <span className="font-headline-md text-[18px] text-on-surface">Ortopedia Funcional dos Maxilares</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center">
                <span className="material-symbols-outlined">auto_awesome</span>
              </div>
              <span className="font-headline-md text-[18px] text-on-surface">Estética e Funcionalidade Exclusiva</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
