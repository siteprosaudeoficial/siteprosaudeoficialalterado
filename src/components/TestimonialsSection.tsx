import React from 'react';

const TestimonialsSection = () => {
  const testimonials = [
    {
      text: '"Consegui agendar minha consulta em minutos! O atendimento foi excelente e os preços são muito justos."',
      image: 'https://i.ibb.co/1kKb40K/img-1.jpg',
      name: 'Maria Silva'
    },
    {
      text: '"Finalmente encontrei um serviço de saúde que funciona de verdade. Recomendo para toda minha família!"',
      image: 'https://i.ibb.co/RGyV5B7H/img-2.jpg',
      name: 'João Santos'
    },
    {
      text: '"O check-up programado mudou minha vida. Agora cuido da minha saúde de forma preventiva e organizada."',
      image: 'https://i.ibb.co/sv7L8pNm/img-3.jpg',
      name: 'Ana Costa'
    },
    {
      text: '"Praticidade e qualidade em um só lugar. A Prosaude facilitou muito o cuidado com minha saúde."',
      image: 'https://i.ibb.co/cKnmWqF9/img-4.jpg',
      name: 'Carlos Lima'
    }
  ];

  return (
    <section className="bg-gradient-to-r from-[#90deeb] to-[#7ccad7] py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl lg:text-5xl font-black text-[#004a7c] mb-8 tracking-wide">
            O que dizem nossos clientes
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="text-center">
              {/* Client Photo */}
              <div className="w-32 h-32 mx-auto mb-6 rounded-full overflow-hidden border-4 border-white shadow-lg">
                <img 
                  src={testimonial.image} 
                  alt={testimonial.name}
                  className="w-full h-full object-cover"
                />
              </div>
              
              {/* Testimonial Text */}
              <p className="text-[#004a7c] text-sm leading-relaxed max-w-xs mx-auto mb-3">
                {testimonial.text}
              </p>
              
              {/* Client Name */}
              <p className="text-[#004a7c] font-semibold text-sm">
                {testimonial.name}
              </p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <a 
            href="https://wa.me/558630851520?text=Ol%C3%A1!%20Vim%20pelo%20site%20e%20gostaria%20de%20agendar%20uma%20consulta!"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#ff0000] hover:bg-red-600 text-white px-8 py-3 rounded-full font-semibold transition-colors inline-block"
          >
            Agendar consulta
          </a>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;