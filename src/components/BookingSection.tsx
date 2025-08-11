import React, { useState } from 'react';
import { User, Activity, BarChart3, Scissors, Smile, Brain, Home, Dumbbell, Heart, Pill, ChevronLeft, ChevronRight } from 'lucide-react';

const BookingSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  
  const services = [
    { icon: User, title: 'Consultas', color: '#3b82f6' },
    { icon: Activity, title: 'Exames', color: '#ef4444' },
    { icon: BarChart3, title: 'Checkup', color: '#10b981' },
    { icon: Scissors, title: 'Cirurgias', color: '#f59e0b' },
    { icon: Smile, title: 'Odontologia', color: '#8b5cf6' },
    { icon: Brain, title: 'Psicologia', color: '#ec4899' },
    { icon: Home, title: 'Homecare', color: '#06b6d4' },
    { icon: Dumbbell, title: 'Academias', color: '#84cc16' },
    { icon: Heart, title: 'Pets', color: '#f97316' },
    { icon: Pill, title: 'Farmácias', color: '#6366f1' }
  ];

  const itemsPerPage = 6;
  const totalPages = Math.ceil(services.length / itemsPerPage);

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === totalPages - 1 ? 0 : prevIndex + 1
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? totalPages - 1 : prevIndex - 1
    );
  };

  const getCurrentServices = () => {
    const startIndex = currentIndex * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    return services.slice(startIndex, endIndex);
  };

  return (
    <section className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Services Navigation - Desktop */}
        <div className="hidden md:block relative">
          <button 
            onClick={prevSlide}
            className="absolute left-0 top-1/2 transform -translate-y-1/2 z-10 bg-[#a7e0eb] hover:bg-[#87cedb] rounded-full p-3 transition-colors shadow-lg"
          >
            <ChevronLeft className="w-6 h-6 text-[#004a7c]" />
          </button>
          
          <button 
            onClick={nextSlide}
            className="absolute right-0 top-1/2 transform -translate-y-1/2 z-10 bg-[#a7e0eb] hover:bg-[#87cedb] rounded-full p-3 transition-colors shadow-lg"
          >
            <ChevronRight className="w-6 h-6 text-[#004a7c]" />
          </button>

          <div className="grid grid-cols-6 gap-8 px-16">
            {getCurrentServices().map((service, index) => {
              const Icon = service.icon;
              return (
                <div 
                  key={currentIndex * itemsPerPage + index}
                  className="flex flex-col items-center text-center group cursor-pointer"
                >
                  {/* Icon Circle */}
                  <div 
                    className="w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24 rounded-full flex items-center justify-center mb-3 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-110 border-4 border-white flex-shrink-0"
                    style={{ backgroundColor: service.color }}
                  >
                    <Icon className="w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 text-white" strokeWidth={1.5} />
                  </div>
                  
                  {/* Service Title */}
                  <p className="text-[#004a7c] font-semibold text-sm sm:text-base group-hover:text-[#003557] transition-colors">
                    {service.title}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Pagination Dots */}
          <div className="flex justify-center mt-6 space-x-2">
            {Array.from({ length: totalPages }).map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-colors ${
                  index === currentIndex 
                    ? 'bg-[#004a7c]' 
                    : 'bg-[#a7e0eb] hover:bg-[#87cedb]'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Services Navigation - Mobile */}
        <div className="md:hidden">
          <div className="grid grid-cols-3 gap-4 px-4">
            {getCurrentServices().map((service, index) => {
              const Icon = service.icon;
              return (
                <div 
                  key={currentIndex * itemsPerPage + index}
                  className="flex flex-col items-center text-center group cursor-pointer"
                >
                  {/* Icon Circle */}
                  <div 
                    className="w-16 h-16 rounded-full flex items-center justify-center mb-3 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-110 border-4 border-white flex-shrink-0"
                    style={{ backgroundColor: service.color }}
                  >
                    <Icon className="w-8 h-8 text-white" strokeWidth={1.5} />
                  </div>
                  
                  {/* Service Title */}
                  <p className="text-[#004a7c] font-semibold text-sm group-hover:text-[#003557] transition-colors">
                    {service.title}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Mobile Navigation Arrows - Below content */}
          <div className="flex justify-center items-center mt-6 space-x-4">
            <button 
              onClick={prevSlide}
              className="bg-[#a7e0eb] hover:bg-[#87cedb] rounded-full p-3 transition-colors shadow-lg"
            >
              <ChevronLeft className="w-6 h-6 text-[#004a7c]" />
            </button>
            
            {/* Pagination Dots */}
            <div className="flex space-x-2">
              {Array.from({ length: totalPages }).map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-3 h-3 rounded-full transition-colors ${
                    index === currentIndex 
                      ? 'bg-[#004a7c]' 
                      : 'bg-[#a7e0eb] hover:bg-[#87cedb]'
                  }`}
                />
              ))}
            </div>
            
            <button 
              onClick={nextSlide}
              className="bg-[#a7e0eb] hover:bg-[#87cedb] rounded-full p-3 transition-colors shadow-lg"
            >
              <ChevronRight className="w-6 h-6 text-[#004a7c]" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BookingSection;