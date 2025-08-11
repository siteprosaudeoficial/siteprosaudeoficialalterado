import React from 'react';

const SpecialtiesSection = () => {
  const specialties = [
    {
      title: 'Saúde da Mulher',
      image: 'https://i.ibb.co/pj72zDsC/saude-da-mulher.png',
      alt: 'Saúde da Mulher'
    },
    {
      title: 'Saúde do Homem',
      image: 'https://i.ibb.co/nsbXW0fH/saude-do-homem.png',
      alt: 'Saúde do Homem'
    },
    {
      title: 'Saúde Mental',
      image: 'https://i.ibb.co/1YV5RbCL/saude-mental.png',
      alt: 'Saúde Mental'
    },
    {
      title: 'Saúde Bucal',
      image: 'https://i.ibb.co/ch5S6VJ5/saude-bucal.png',
      alt: 'Saúde Bucal'
    }
  ];

  return (
    <section className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row justify-between items-center lg:items-start mb-16 text-center lg:text-left">
          <div className="mb-8 lg:mb-0">
            <h2 className="text-4xl lg:text-5xl font-black text-[#004a7c] leading-tight tracking-wide max-w-4xl">
              Prevenção é o melhor caminho para uma vida longa e saudável.
            </h2>
          </div>
          
          <div className="flex-shrink-0">
            <a 
              href="https://wa.me/558630851520?text=Ol%C3%A1!%20Vim%20pelo%20site%20e%20gostaria%20de%20come%C3%A7ar%20agora!"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#ff0000] hover:bg-red-600 text-white px-12 py-4 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl inline-block"
            >
              Começar Agora
            </a>
          </div>
        </div>

        {/* Specialties Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {specialties.map((specialty, index) => (
            <div 
              key={index}
              className="group text-center"
            >
              {/* Image Container */}
              <div className="mb-6">
                <div className="w-full aspect-square bg-gray-200 rounded-3xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                  <img 
                    src={specialty.image} 
                    alt={specialty.alt}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              
              {/* Title */}
              <h3 className="text-xl font-bold text-[#004a7c] mb-4">
                {specialty.title}
              </h3>
              
              {/* Action Button */}
              <a 
                href="https://wa.me/558630851520?text=Ol%C3%A1!%20Vim%20pelo%20site%20e%20gostaria%20de%20agendar%20uma%20consulta!"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#ff0000] hover:bg-red-600 text-white px-8 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 shadow-md hover:shadow-lg text-sm inline-block"
              >
                Agendar consulta
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SpecialtiesSection;