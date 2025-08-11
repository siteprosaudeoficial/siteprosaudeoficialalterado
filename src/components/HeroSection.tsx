import React from 'react';

const HeroSection = () => {
  return (
    <section className="bg-gradient-to-r from-[#2cbaec] to-[#1ea5d1] pt-32 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          {/* WhatsApp Button - positioned within hero section */}
          <div className="absolute bottom-6 right-6 z-10">
            <a
              href="https://wa.me/558630851520?text=Ol%C3%A1!%20Vim%20pelo%20site%20e%20gostaria%20de%20mais%20informa%C3%A7%C3%B5es!"
              target="_blank"
              rel="noopener noreferrer"
              className="block transition-all duration-300 transform hover:scale-110"
            >
              <img 
                src="https://i.ibb.co/4Zvr7vPn/icone-wpp-1.png" 
                alt="WhatsApp" 
                className="w-14 h-14 object-contain"
              />
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center min-h-[70vh]">
            {/* Left Content */}
            <div className="text-left">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white mb-8 leading-tight">
                Saúde de qualidade<br />
                na palma da sua<br />
                mão.
              </h1>
              
              <p className="text-xl lg:text-2xl text-white mb-12 font-medium leading-relaxed">
                Conectamos você às melhores clínicas e aos<br />
                melhores profissionais.
              </p>
              
              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <a 
                  href="https://wa.me/558630851520?text=Ol%C3%A1!%20Vim%20pelo%20site%20e%20gostaria%20de%20agendar%20uma%20consulta!"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#ff0000] hover:bg-red-600 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 shadow-lg text-center"
                >
                  Agendar
                </a>
                <button 
                  onClick={() => document.getElementById('app-download')?.scrollIntoView({ behavior: 'smooth' })}
                  className="bg-white hover:bg-gray-50 text-[#004a7c] px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 shadow-lg"
                >
                  Como funciona
                </button>
              </div>
            </div>

            {/* Right Content - Doctor Image */}
            <div className="flex justify-center lg:justify-end">
              <div className="relative">
                {/* Doctor image */}
                <div>
                  <img 
                    src="https://i.ibb.co/WWPR2s9P/Imagem-mulher-sess-o-1.png" 
                    alt="Médica Prosaude" 
                    className="w-96 h-96 lg:w-[500px] lg:h-[500px] object-contain"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
  );
};

export default HeroSection;