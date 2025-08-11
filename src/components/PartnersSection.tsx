import React from 'react';

const PartnersSection = () => {
  const partnerLogos = [
    'https://i.ibb.co/LLzW62Q/1.png',
    'https://i.ibb.co/Xr2VY9Y3/2.png',
    'https://i.ibb.co/pB7fg5rP/3.png',
    'https://i.ibb.co/xV3Xdgy/4.png',
    'https://i.ibb.co/0RwT7KHF/5.png',
    'https://i.ibb.co/Q3HmNx2K/6.png',
    'https://i.ibb.co/0pK0jHjx/7.png',
    'https://i.ibb.co/8Dsqf29h/8.png'
  ];

  // Duplicate logos for seamless loop
  const duplicatedLogos = [...partnerLogos, ...partnerLogos];

  return (
    <section className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          {/* Title without background */}
          <h2 className="text-3xl lg:text-4xl font-black text-[#004a7c] tracking-wide mb-8">
            Alguns parceiros prosaude
          </h2>
          
          {/* Partners Carousel - Continuous Animation with fade effect */}
          <div className="relative mb-8 overflow-hidden">
            {/* Left fade overlay */}
            <div className="absolute left-0 top-0 w-20 h-full bg-gradient-to-r from-white to-transparent z-10 pointer-events-none"></div>
            {/* Right fade overlay */}
            <div className="absolute right-0 top-0 w-20 h-full bg-gradient-to-l from-white to-transparent z-10 pointer-events-none"></div>
            
            <div className="flex animate-scroll-continuous">
              {duplicatedLogos.map((logo, index) => (
                <div 
                  key={index}
                  className="w-36 h-36 md:w-40 md:h-40 bg-white rounded-full flex items-center justify-center mx-6 flex-shrink-0 border-4 border-[#a7e0eb]"
                >
                  <img 
                    src={logo} 
                    alt={`Parceiro ${(index % partnerLogos.length) + 1}`}
                    className="w-28 h-28 md:w-32 md:h-32 object-contain rounded-full p-2"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Text and Button Row */}
          <div className="flex flex-col md:flex-row items-center justify-center md:justify-between max-w-3xl mx-auto gap-6 md:gap-4">
            <p className="text-[#004a7c] text-lg leading-relaxed text-center md:text-left">
              Uma rede de parceiros prontos para<br />
              atender você. Sempre que você precisar.
            </p>
            <a 
              href="https://wa.me/558630851520?text=Ol%C3%A1!%20Vim%20pelo%20site%20e%20gostaria%20de%20come%C3%A7ar%20agora!"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#2cbaec] hover:bg-[#1ea5d1] text-white px-8 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg flex-shrink-0 inline-block"
            >
              Começar Agora
            </a>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes scroll-continuous {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        
        .animate-scroll-continuous {
          animation: scroll-continuous 20s linear infinite;
        }
        
        @media (max-width: 768px) {
          .animate-scroll-continuous {
            animation: scroll-continuous 6s linear infinite;
          }
        }
        
        .animate-scroll-continuous:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
};

export default PartnersSection;