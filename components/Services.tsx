import React from 'react';
import { ServiceItem } from '../types';
import { CodeIcon, CpuIcon, PenToolIcon, SearchIcon } from './Icons';

const servicesList: ServiceItem[] = [
  {
    id: 'web',
    title: 'Criação de Sites',
    description: 'Desenvolvimento de sites modernos, responsivos e otimizados para conversão. Lojas virtuais, landing pages e sistemas web.',
    icon: <CodeIcon className="w-8 h-8 text-sd-accent" />,
  },
  {
    id: 'consulting',
    title: 'Consultoria de TI',
    description: 'Assessoria completa para compra de equipamentos, servidores e estruturação de redes para sua empresa economizar e ganhar performance.',
    icon: <CpuIcon className="w-8 h-8 text-purple-500" />,
  },
  {
    id: 'branding',
    title: 'Design & Branding',
    description: 'Criação de identidade visual, logotipos marcantes e materiais gráficos que transmitem profissionalismo e confiança.',
    icon: <PenToolIcon className="w-8 h-8 text-pink-500" />,
  },
  {
    id: 'seo',
    title: 'SEO & Marketing',
    description: 'Estratégias para colocar seu site no topo do Google. Ajudamos sua empresa a ser encontrada por quem realmente quer comprar.',
    icon: <SearchIcon className="w-8 h-8 text-green-500" />,
  },
];

const Services: React.FC = () => {
  return (
    <section id="services" className="py-20 bg-sd-900">
      <div className="max-w-screen-xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Nossas Especialidades</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Soluções integradas para impulsionar seu negócio no mundo digital e físico.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {servicesList.map((service) => (
            <div
              key={service.id}
              className="group p-8 bg-sd-800 rounded-2xl border border-gray-700 hover:border-sd-accent/50 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-sd-accent/10 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity transform group-hover:scale-150 duration-500">
                {service.icon}
              </div>
              
              <div className="relative z-10">
                <div className="w-14 h-14 bg-sd-900 rounded-xl flex items-center justify-center mb-6 shadow-inner border border-gray-700 group-hover:border-sd-accent/30 transition-colors">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-sd-accent transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;