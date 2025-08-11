import React from 'react';

const AppDownloadSection = () => {
  const features = [
    'Notificações de lembrete de consulta',
    'Acesso fácil às sessões por vídeo',
    'Visualização de prescrições e atestados',
    'histórico de consultas diretamente no seu celular.'
  ];

  const benefits = [
    'Compare preços e agende online',
    'Atendimento rápido e sem plano de saúde',
    'Profissionais avaliados por outros pacientes',
    'Telemedicina e serviços domiciliares',
    'Prático, seguro e digital'
  ];

  return (
    <section 
      id="app-download"
      className="py-20 relative overflow-hidden"
      style={{ backgroundColor: '#25c6e3' }}
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-10 left-10 w-32 h-32 bg-white/20 rounded-full"></div>
        <div className="absolute top-40 right-20 w-24 h-24 bg-white/20 rounded-full"></div>
        <div className="absolute bottom-20 left-1/4 w-16 h-16 bg-white/20 rounded-full"></div>
        <div className="absolute bottom-40 right-1/3 w-20 h-20 bg-white/20 rounded-full"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Phone Image */}
          <div className="flex justify-center lg:justify-start">
            <div className="relative">
              <img 
                src="https://i.ibb.co/fc6RrKp/falta-converter-nova-imagem-celular.png" 
                alt="App Prosaude" 
                className="w-80 sm:w-96 lg:w-[420px] h-auto drop-shadow-2xl"
              />
            </div>
          </div>

          {/* Content */}
          <div className="text-center lg:text-left">
            <h2 className="text-4xl lg:text-5xl font-black text-white mb-12 leading-tight tracking-wide">
              Baixe o App, escolha o seu plano de acesso e comece a usar.
            </h2>
            
            {/* Feature Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
              {/* First Feature Card */}
              <div className="bg-white/20 backdrop-blur-sm rounded-3xl p-6 border border-white/30">
                <ul className="space-y-3 text-white text-sm">
                  {features.map((feature, index) => (
                    <li key={index} className="flex items-start">
                      <span className="w-2 h-2 bg-white rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Second Feature Card */}
              <div className="bg-white/20 backdrop-blur-sm rounded-3xl p-6 border border-white/30">
                <ul className="space-y-3 text-white text-sm">
                  {benefits.map((benefit, index) => (
                    <li key={index} className="flex items-start">
                      <span className="w-2 h-2 bg-white rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AppDownloadSection;