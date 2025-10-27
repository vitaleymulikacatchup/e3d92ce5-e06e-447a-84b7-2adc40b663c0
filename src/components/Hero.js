import React from 'react';

const Hero = () => {
  return (
    <section className="relative h-96 lg:h-[500px] overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url(/images/zaporizhzhia-night.jpg)'
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 hero-overlay"></div>
      </div>
      
      {/* Content */}
      <div className="relative z-10 h-full flex items-center justify-center">
        <div className="text-center px-4">
          <h1 className="text-4xl lg:text-6xl font-bold text-yellow-400 hero-text mb-4">
            ЕНЕРГІЯ - ЦЕ ЖИТТЯ
          </h1>
          <p className="text-white text-lg lg:text-xl hero-text max-w-2xl mx-auto">
            Запорізька обленерго забезпечує надійне електропостачання регіону
          </p>
        </div>
      </div>
    </section>
  );
};

export default Hero;