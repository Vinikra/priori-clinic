export default function Technologies() {
  const techs = [
    {
      title: "Laser LiteTouch™",
      description: "Pioneirismo em Rondonópolis. O laser israelense que substitui o temido 'motorzinho', proporcionando tratamentos silenciosos e, na maioria dos casos, livres de anestesia.",
      icon: "flare"
    },
    {
      title: "Escaneamento iTero™",
      description: "O fim absoluto das moldagens desconfortáveis. Captura 3D de altíssima precisão para um planejamento ortodôntico 100% previsível e seguro.",
      icon: "3d_rotation"
    },
    {
      title: "Diagnóstico Digital",
      description: "Transparência total em seu tratamento. Com imagens intraorais em alta definição, você visualiza e compreende cada detalhe da sua saúde bucal em tempo real.",
      icon: "photo_camera"
    },
    {
      title: "Gestão Integrada",
      description: "Acompanhamento exclusivo. Por meio de nosso sistema integrado, você tem controle e visibilidade absoluta sobre a evolução de cada etapa do seu plano de tratamento.",
      icon: "view_kanban"
    }
  ];

  return (
    <section id="tecnologias" className="w-full max-w-[1280px] mx-auto px-4 md:px-margin-desktop py-12 md:py-24">
      <div className="mb-12 text-center max-w-3xl mx-auto">
        <h2 className="font-headline-lg text-[28px] md:text-[40px] text-on-surface mb-4 leading-tight">
          Tecnologia de Nível Internacional a Serviço do Seu <span className="text-primary font-bold">Conforto.</span>
        </h2>
        <p className="font-body-lg text-on-surface-variant text-[16px] md:text-[18px]">
          Nosso compromisso com a excelência exige os melhores equipamentos do mundo. Conheça as inovações que transformam sua visita em uma experiência indolor, ágil e extraordinária.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {techs.map((tech, index) => (
          <div key={index} className="bg-surface-container-lowest border border-outline-variant/30 p-8 rounded-2xl hover:shadow-lg transition-shadow group flex flex-col items-center text-center">
            <div className="w-16 h-16 bg-primary-container text-on-primary-container rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <span className="material-symbols-outlined text-[32px]">{tech.icon}</span>
            </div>
            <h3 className="font-headline-md text-xl text-on-surface mb-3">{tech.title}</h3>
            <p className="font-body-md text-on-surface-variant">{tech.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
