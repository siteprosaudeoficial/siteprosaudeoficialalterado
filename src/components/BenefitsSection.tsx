import React from 'react';
import { CheckCircle, Percent, Shield } from 'lucide-react';

const BenefitsSection = () => {
  const benefits = [
    {
      icon: CheckCircle,
      title: 'Acesso fácil',
      description: 'Consultas, exames, check-ups, psicologia, odontologia e outros, tudo em um só lugar.',
      subtitle: 'Agendamento online, sem precisar ligar ou se deslocar.',
      color: '#10b981',
      bgColor: 'from-emerald-400 to-green-500'
    },
    {
      icon: Percent,
      title: 'Descontos e condições especiais',
      description: 'Preços competitivos que o mercado tradicional ou planos de saúde. Descontos de até 60%.',
      subtitle: 'Compare valores, tempo de espera, qualidade e avaliações dos profissionais e clínicas.',
      color: '#ef4444',
      bgColor: 'from-red-500 to-red-600'
    },
    {
      icon: Shield,
      title: 'Saúde preventiva',
      description: 'Check-ups e pacotes de exames com curadoria e foco na prevenção.',
      subtitle: 'Check-ups e pacotes de exames com curadoria e foco na prevenção.',
      color: '#3b82f6',
      bgColor: 'from-blue-500 to-blue-600'
    }
  ];

  return (
    <section className="bg-gradient-to-r from-[#2cbaec] to-[#1ea5d1] py-20 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-32 h-32 bg-white rounded-full"></div>
        <div className="absolute top-40 right-20 w-24 h-24 bg-white rounded-full"></div>
        <div className="absolute bottom-20 left-1/4 w-16 h-16 bg-white rounded-full"></div>
        <div className="absolute bottom-40 right-1/3 w-20 h-20 bg-white rounded-full"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="flex flex-col lg:flex-row justify-between items-center lg:items-start mb-16 text-center lg:text-left">
          <div className="mb-8 lg:mb-0">
            <h2 className="text-4xl lg:text-5xl font-black text-white mb-6 leading-tight tracking-wide max-w-4xl">
              Reunimos as melhores clínicas e os melhores profissionais de saúde
            </h2>
            <p className="text-xl text-white/90 font-medium max-w-2xl">
              Sem carência e sem burocracia. Sempre que você precisar.
            </p>
          </div>
          
          <div className="flex-shrink-0">
            <a 
              href="https://wa.me/558630851520?text=Ol%C3%A1!%20Vim%20pelo%20site%20e%20gostaria%20de%20mais%20informa%C3%A7%C3%B5es!"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#ff0000] hover:bg-red-600 text-white px-12 py-4 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl inline-block"
            >
              Agendar
            </a>
          </div>
        </div>

        {/* Benefits Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <div 
                key={index}
                className="group relative"
              >
                {/* Card */}
                <div className="bg-white/95 backdrop-blur-sm rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 hover:scale-105 border border-white/20 min-h-[320px] flex flex-col">
                  {/* Header Badge */}
                  <div className="mb-6">
                    <div 
                      className={`inline-flex items-center px-6 py-3 rounded-full text-white font-semibold text-lg shadow-lg bg-gradient-to-r ${benefit.bgColor}`}
                    >
                      <Icon className="w-6 h-6 mr-3" />
                      {benefit.title}
                    </div>
                  </div>
                  
                  {/* Content */}
                  <div className="flex-1 space-y-4">
                    <p className="text-gray-700 text-base leading-relaxed font-medium">
                      {benefit.description}
                    </p>
                    
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {benefit.subtitle}
                    </p>
                  </div>

                  {/* Bottom Accent */}
                  <div 
                    className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-20 h-2 rounded-t-full transition-all duration-300 group-hover:w-32"
                    style={{ backgroundColor: benefit.color }}
                  ></div>
                </div>

                {/* Hover Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-3xl pointer-events-none"></div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="inline-flex items-center space-x-6 bg-white/20 backdrop-blur-sm rounded-full px-10 py-5 border border-white/30 shadow-lg">
            <span className="text-white font-semibold text-lg">
              Pronto para experimentar a diferença?
            </span>
            <a 
              href="https://wa.me/558630851520?text=Ol%C3%A1!%20Vim%20pelo%20site%20e%20gostaria%20de%20come%C3%A7ar%20agora!"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#ff0000] hover:bg-red-600 text-white px-8 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg inline-block"
            >
              Começar Agora
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;