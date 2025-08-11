import React from 'react';

const EnterpriseSection = () => {
  return (
    <section className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row justify-between items-center lg:items-start mb-16 text-center lg:text-left">
          <div className="mb-8 lg:mb-0">
            <h2 className="text-4xl lg:text-5xl font-black text-[#004a7c] mb-4 tracking-wide leading-tight">
              Escolha a modalidade que melhor combinar com seu perfil.
            </h2>
            <p className="text-xl text-[#004a7c] font-medium">
              Para você e para sua empresa
            </p>
          </div>
          
          <div className="flex-shrink-0">
            <a 
              href="https://wa.me/558630851520?text=Ol%C3%A1!%20Vim%20pelo%20site%20e%20gostaria%20de%20contratar%20um%20plano!"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#ff0000] hover:bg-red-600 text-white px-12 py-4 rounded-full font-semibold text-lg transition-colors shadow-lg inline-block"
            >
              Contratar
            </a>
          </div>
        </div>

        {/* Plans Container */}
        <div className="relative">
          {/* Desktop Layout */}
          <div className="hidden md:block">
            {/* Cards positioned above the blue bar */}
            <div className="relative z-20 mb-[-60px]">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 px-8">
                {/* Basic Card */}
                <div className="flex justify-center">
                  <img 
                    src="https://i.ibb.co/rG5K7vM5/cart-o-1.png" 
                    alt="Prosaude Basic"
                    className="w-64 h-40 object-contain drop-shadow-2xl"
                  />
                </div>
                
                {/* Plus Card */}
                <div className="flex justify-center">
                  <img 
                    src="https://i.ibb.co/CKvskWwK/cart-o-2.png" 
                    alt="Prosaude Plus"
                    className="w-64 h-40 object-contain drop-shadow-2xl"
                  />
                </div>
                
                {/* Blue Card */}
                <div className="flex justify-center">
                  <img 
                    src="https://i.ibb.co/8nBkVXhp/cart-o-3.png" 
                    alt="Prosaude Blue"
                    className="w-64 h-40 object-contain drop-shadow-2xl"
                  />
                </div>
              </div>
            </div>

            {/* Background rounded container - same style as CheckupSection */}
            <div 
              className="rounded-3xl p-8 shadow-xl"
              style={{ backgroundColor: '#2cbaec' }}
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-12">
                {/* Basic Plan Content */}
                <div className="text-left px-4">
                  <h3 className="text-xl font-bold text-white mb-6">prosaude basic</h3>
                  <p className="text-white/90 text-sm mb-4 leading-relaxed">
                    Para quem busca economia e praticidade.
                  </p>
                  
                  {/* Features List */}
                  <ul className="text-white/90 text-sm mb-8 space-y-1">
                    <li>Tabela especial de descontos</li>
                    <li>Telemedicina 24 horas</li>
                    <li>Seguro acidente</li>
                  </ul>
                  
                  {/* CTA Button */}
                  <div className="mb-6">
                    <a 
                      href="https://wa.me/558630851520?text=Ol%C3%A1!%20Vim%20pelo%20site%20e%20gostaria%20de%20contratar%20o%20plano%20Basic!"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-[#ff0000] hover:bg-red-600 text-white px-6 py-2 rounded-full font-medium transition-colors text-sm inline-block"
                    >
                      Contratar
                    </a>
                  </div>
                  
                  {/* Price */}
                  <div className="text-left">
                    <span className="text-3xl font-bold text-white">R$ 21,00</span>
                    <span className="text-white/80 text-sm ml-1">/mensal</span>
                  </div>

                  {/* Vertical divider */}
                  <div className="hidden md:block absolute top-8 bottom-8 w-px bg-white/30" 
                       style={{ left: '33.33%' }}>
                  </div>
                </div>
                
                {/* Plus Plan Content */}
                <div className="text-left px-4">
                  <h3 className="text-xl font-bold text-white mb-6">prosaude plus</h3>
                  <p className="text-white/90 text-sm mb-4 leading-relaxed">
                    Para quem busca economia, praticidade e prevenção.
                  </p>
                  
                  {/* Features List */}
                  <ul className="text-white/90 text-sm mb-8 space-y-1">
                    <li>Tabela especial de descontos</li>
                    <li>Telemedicina 24 horas</li>
                    <li>Checkup programado</li>
                    <li>Seguro saúde</li>
                  </ul>
                  
                  {/* CTA Button */}
                  <div className="mb-6">
                    <a 
                      href="https://wa.me/558630851520?text=Ol%C3%A1!%20Vim%20pelo%20site%20e%20gostaria%20de%20contratar%20o%20plano%20Plus!"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-[#ff0000] hover:bg-red-600 text-white px-6 py-2 rounded-full font-medium transition-colors text-sm inline-block"
                    >
                      Contratar
                    </a>
                  </div>
                  
                  {/* Price */}
                  <div className="text-left">
                    <span className="text-3xl font-bold text-white">R$ 39,00</span>
                    <span className="text-white/80 text-sm ml-1">/mensal</span>
                  </div>

                  {/* Vertical divider */}
                  <div className="hidden md:block absolute top-8 bottom-8 w-px bg-white/30" 
                       style={{ left: '66.66%' }}>
                  </div>
                </div>
                
                {/* Blue Plan Content */}
                <div className="text-left px-4">
                  <h3 className="text-xl font-bold text-white mb-6">prosaude blue</h3>
                  <p className="text-white/90 text-sm mb-4 leading-relaxed">
                    Tenha economia, praticidade, prevenção e conforto.
                  </p>
                  
                  {/* Features List */}
                  <ul className="text-white/90 text-sm mb-8 space-y-1">
                    <li>Tabela especial de descontos</li>
                    <li>Telemedicina 24 horas</li>
                    <li>Check-up programado</li>
                    <li>Atendimento exclusivo</li>
                    <li>Seguro saúde</li>
                  </ul>
                  
                  {/* CTA Button */}
                  <div className="mb-6">
                    <a 
                      href="https://wa.me/558630851520?text=Ol%C3%A1!%20Vim%20pelo%20site%20e%20gostaria%20de%20contratar%20o%20plano%20Blue!"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-[#ff0000] hover:bg-red-600 text-white px-6 py-2 rounded-full font-medium transition-colors text-sm inline-block"
                    >
                      Contratar
                    </a>
                  </div>
                  
                  {/* Price */}
                  <div className="text-left">
                    <span className="text-3xl font-bold text-white">R$ 49,00</span>
                    <span className="text-white/80 text-sm ml-1">/mensal</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile Layout */}
          <div className="md:hidden space-y-8">
            {/* Basic Plan */}
            <div className="text-center">
              {/* Basic Card */}
              <div className="flex justify-center">
                <img 
                  src="https://i.ibb.co/rG5K7vM5/cart-o-1.png" 
                  alt="Prosaude Basic"
                  className="w-48 h-32 object-contain drop-shadow-2xl mb-4"
                />
              </div>
              
              <div 
                className="rounded-3xl p-6 shadow-xl"
                style={{ backgroundColor: '#2cbaec' }}
              >
                <h3 className="text-xl font-bold text-white mb-4">prosaude basic</h3>
                <p className="text-white/90 text-sm mb-4 leading-relaxed">
                  Para quem busca economia e praticidade.
                </p>
                
                {/* Features List */}
                <ul className="text-white/90 text-sm mb-6 space-y-1">
                  <li>Tabela especial de descontos</li>
                  <li>Telemedicina 24 horas</li>
                  <li>Seguro acidente</li>
                </ul>
                
                {/* CTA Button */}
                <div className="mb-4">
                  <a 
                    href="https://wa.me/558630851520?text=Ol%C3%A1!%20Vim%20pelo%20site%20e%20gostaria%20de%20contratar%20o%20plano%20Basic!"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-[#ff0000] hover:bg-red-600 text-white px-6 py-2 rounded-full font-medium transition-colors text-sm inline-block"
                  >
                    Contratar
                  </a>
                </div>
                
                {/* Price */}
                <div className="text-center">
                  <span className="text-3xl font-bold text-white">R$ 21,00</span>
                  <span className="text-white/80 text-sm ml-1">/mensal</span>
                </div>
              </div>
            </div>

            {/* Plus Plan */}
            <div className="text-center">
              {/* Plus Card */}
              <div className="flex justify-center">
                <img 
                  src="https://i.ibb.co/CKvskWwK/cart-o-2.png" 
                  alt="Prosaude Plus"
                  className="w-48 h-32 object-contain drop-shadow-2xl mb-4"
                />
              </div>
              
              <div 
                className="rounded-3xl p-6 shadow-xl"
                style={{ backgroundColor: '#2cbaec' }}
              >
                <h3 className="text-xl font-bold text-white mb-4">prosaude plus</h3>
                <p className="text-white/90 text-sm mb-4 leading-relaxed">
                  Para quem busca economia, praticidade e prevenção.
                </p>
                
                {/* Features List */}
                <ul className="text-white/90 text-sm mb-6 space-y-1">
                  <li>Tabela especial de descontos</li>
                  <li>Telemedicina 24 horas</li>
                  <li>Checkup programado</li>
                  <li>Seguro saúde</li>
                </ul>
                
                {/* CTA Button */}
                <div className="mb-4">
                  <a 
                    href="https://wa.me/558630851520?text=Ol%C3%A1!%20Vim%20pelo%20site%20e%20gostaria%20de%20contratar%20o%20plano%20Plus!"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-[#ff0000] hover:bg-red-600 text-white px-6 py-2 rounded-full font-medium transition-colors text-sm inline-block"
                  >
                    Contratar
                  </a>
                </div>
                
                {/* Price */}
                <div className="text-center">
                  <span className="text-3xl font-bold text-white">R$ 39,00</span>
                  <span className="text-white/80 text-sm ml-1">/mensal</span>
                </div>
              </div>
            </div>

            {/* Blue Plan */}
            <div className="text-center">
              {/* Blue Card */}
              <div className="flex justify-center">
                <img 
                  src="https://i.ibb.co/8nBkVXhp/cart-o-3.png" 
                  alt="Prosaude Blue"
                  className="w-48 h-32 object-contain drop-shadow-2xl mb-4"
                />
              </div>
              
              <div 
                className="rounded-3xl p-6 shadow-xl"
                style={{ backgroundColor: '#2cbaec' }}
              >
                <h3 className="text-xl font-bold text-white mb-4">prosaude blue</h3>
                <p className="text-white/90 text-sm mb-4 leading-relaxed">
                  Tenha economia, praticidade, prevenção e conforto.
                </p>
                
                {/* Features List */}
                <ul className="text-white/90 text-sm mb-6 space-y-1">
                  <li>Tabela especial de descontos</li>
                  <li>Telemedicina 24 horas</li>
                  <li>Check-up programado</li>
                  <li>Atendimento exclusivo</li>
                  <li>Seguro saúde</li>
                </ul>
                
                {/* CTA Button */}
                <div className="mb-4">
                  <a 
                    href="https://wa.me/558630851520?text=Ol%C3%A1!%20Vim%20pelo%20site%20e%20gostaria%20de%20contratar%20o%20plano%20Blue!"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-[#ff0000] hover:bg-red-600 text-white px-6 py-2 rounded-full font-medium transition-colors text-sm inline-block"
                  >
                    Contratar
                  </a>
                </div>
                
                {/* Price */}
                <div className="text-center">
                  <span className="text-3xl font-bold text-white">R$ 49,00</span>
                  <span className="text-white/80 text-sm ml-1">/mensal</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EnterpriseSection;