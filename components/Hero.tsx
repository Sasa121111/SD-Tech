import React from 'react';
import { ArrowRightIcon, CodeIcon } from './Icons';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full z-0 pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-sd-accent/20 rounded-full blur-[100px] animate-pulse-slow"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-600/20 rounded-full blur-[100px] animate-pulse-slow" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="relative z-10 max-w-screen-xl mx-auto px-4 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-sd-800/50 border border-sd-accent/30 text-sd-accent text-sm font-medium mb-8 backdrop-blur-sm animate-float">
          <CodeIcon className="w-4 h-4" />
          <span>Inovação Digital ao seu Alcance</span>
        </div>

        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-white mb-6">
          Transforme sua presença <br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-sd-accent to-purple-500">
            Digital com a SD Tech
          </span>
        </h1>

        <p className="max-w-2xl mx-auto text-lg md:text-xl text-gray-400 mb-10 leading-relaxed">
          Especialistas em desenvolvimento web, consultoria de TI e crescimento de marca.
          Ajudamos sua empresa a conquistar mais clientes e dominar o mercado digital.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <a
            href="#contact"
            className="group relative inline-flex items-center justify-center px-8 py-3.5 text-base font-semibold text-white bg-sd-accent rounded-full overflow-hidden transition-all duration-300 hover:shadow-[0_0_20px_rgba(14,165,233,0.6)] hover:scale-105"
          >
            <span className="relative z-10 flex items-center gap-2">
              Iniciar Projeto <ArrowRightIcon className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-blue-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </a>
          
          <a
            href="#services"
            className="inline-flex items-center justify-center px-8 py-3.5 text-base font-semibold text-white border border-gray-700 rounded-full hover:bg-gray-800 transition-all duration-300 hover:border-gray-600"
          >
            Nossos Serviços
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;