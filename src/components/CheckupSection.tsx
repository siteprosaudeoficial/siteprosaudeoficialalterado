import React from 'react';
import { User, Users, UserCheck, Smile } from 'lucide-react';

const CheckupSection = () => {
  const checkupPlans = [
    {
      icon: User,
      title: 'Check-up\nGeral',
      description: 'Ideal para aqueles que querem manter a saúde em dia com avaliações regulares.',
      price: 'R$ 33,00',
      period: '/mensal',
      color: '#2cbaec'
    },
    {
      icon: Users,
      title: 'Check-up\nMulheres',
      description: 'Plano específico para mulheres com exames ginecológicos e preventivos.',
      price: 'R$ 49,00',
      period: '/mensal',
      color: '#2cbaec'
    },
    {
      icon: UserCheck,
      title: 'Check-up\nHomens',
      description: 'Plano específico para homens com exames urológicos e cardiológicos.',
      price: 'R$ 49,00',
      period: '/mensal',
      color: '#2cbaec'
    },
    {
      icon: Smile,
      title: 'Check-up\nOdontológico',
      description: 'Cuidado completo com sua saúde bucal com consultas e limpezas regulares.',
      price: 'R$ 33,00',
      period: '/mensal',
      color: '#2cbaec'
    }
  ];

  return (
    <section className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row justify-between items-center lg:items-start mb-16 text-center lg:text-left">
          <div className="mb-8 lg:mb-0">
            <h2 className="text-4xl lg:text-5xl font-black text-[#004a7c] mb-4 tracking-wide leading-tight">
              Check-up programado Prosaude.
            </h2>
            <p className="text-xl text-[#004a7c] font-medium">
              Escolha o seu e mantenha sua saúde em dia.
            </p>
          </div>
          
          <div className="flex-shrink-0">
            <a 
              href="https://wa.me/558630851520?text=Ol%C3%A1!%20Vim%20pelo%20site%20e%20gostaria%20de%20agendar%20um%20check-up!"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#ff0000] hover:bg-red-600 text-white px-12 py-4 rounded-full font-semibold text-lg transition-colors shadow-lg inline-block"
            >
              Agendar
            </a>
          </div>
        </div>

        {/* Plans Container */}
        <div className="relative">
          {/* Mobile Layout */}
          <div className="md:hidden">
            <div 
              className="rounded-3xl p-8 shadow-xl"
              style={{ backgroundColor: '#2cbaec' }}
            >
              <div className="space-y-8">
                {checkupPlans.map((plan, index) => {
                  const Icon = plan.icon;
                  return (
                    <div key={index}>
                      <div className="text-left">
                        {/* Icon and Title */}
                        <div className="flex items-start mb-6">
                          <div className="w-12 h-12 mr-4 flex-shrink-0">
                            <Icon className="w-12 h-12 text-white" strokeWidth={1.5} />
                          </div>
                          <div>
                            <h3 className="text-xl font-bold text-white leading-tight whitespace-pre-line">
                              {plan.title}
                            </h3>
                          </div>
                        </div>
                        
                        {/* Description */}
                        <p className="text-white/90 text-sm mb-8 leading-relaxed">
                          {plan.description}
                        </p>
                        
                        {/* CTA Button */}
                        <div className="mb-6">
                          <button className="bg-[#ff0000] hover:bg-red-600 text-white px-6 py-2 rounded-full font-medium transition-colors text-sm">
                            Agendar
                          </button>
                        </div>
                        
                        {/* Price */}
                        <div className="text-left">
                          <span className="text-3xl font-bold text-white">{plan.price}</span>
                          <span className="text-white/80 text-sm ml-1">{plan.period}</span>
                        </div>
                      </div>
                      
                      {/* Separator line - only show between items, not after last */}
                      {index < checkupPlans.length - 1 && (
                        <div className="mt-8 pt-8 border-t border-[#11779b]"></div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Desktop Layout */}
          <div className="hidden md:block">
          {/* Background rounded container */}
          <div 
            className="rounded-3xl p-8 shadow-xl"
            style={{ backgroundColor: '#2cbaec' }}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {checkupPlans.map((plan, index) => {
                const Icon = plan.icon;
                return (
                  <div 
                    key={index}
                    className="text-left"
                  >
                    {/* Icon and Title */}
                    <div className="flex items-start mb-6">
                      <div className="w-12 h-12 mr-4 flex-shrink-0">
                        <Icon className="w-12 h-12 text-white" strokeWidth={1.5} />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-white leading-tight whitespace-pre-line">
                          {plan.title}
                        </h3>
                      </div>
                    </div>
                    
                    {/* Description */}
                    <p className="text-white/90 text-sm mb-8 leading-relaxed">
                      {plan.description}
                    </p>
                    
                    {/* CTA Button */}
                    <div className="mb-6">
                      <a 
                        href="https://wa.me/558630851520?text=Ol%C3%A1!%20Vim%20pelo%20site%20e%20gostaria%20de%20agendar%20um%20check-up!"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-[#ff0000] hover:bg-red-600 text-white px-6 py-2 rounded-full font-medium transition-colors text-sm inline-block"
                      >
                        Agendar
                      </a>
                    </div>
                    
                    {/* Price */}
                    <div className="text-left">
                      <span className="text-3xl font-bold text-white">{plan.price}</span>
                      <span className="text-white/80 text-sm ml-1">{plan.period}</span>
                    </div>

                    {/* Vertical divider - only show between items, not after last */}
                    {index < checkupPlans.length - 1 && (
                      <div className="hidden lg:block absolute top-8 bottom-8 w-px bg-white/30" 
                           style={{ left: `${((index + 1) * 25)}%` }}>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CheckupSection;