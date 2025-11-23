import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Jan', traffic: 1000 },
  { name: 'Fev', traffic: 1500 },
  { name: 'Mar', traffic: 1800 },
  { name: 'Abr', traffic: 2400 },
  { name: 'Mai', traffic: 3500 },
  { name: 'Jun', traffic: 4800 },
];

const ResultsChart: React.FC = () => {
  return (
    <section id="results" className="py-20 bg-sd-800/50">
      <div className="max-w-screen-xl mx-auto px-4 flex flex-col lg:flex-row items-center gap-12">
        <div className="lg:w-1/2">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Resultados Comprovados
          </h2>
          <p className="text-gray-300 mb-6 text-lg">
            Não entregamos apenas código ou imagens; entregamos crescimento. Nossos clientes
            observam um aumento médio significativo no tráfego orgânico e conversão após a implementação
            de nossas estratégias de SEO e Design.
          </p>
          <ul className="space-y-4">
            <li className="flex items-center gap-3 text-gray-300">
              <div className="w-2 h-2 rounded-full bg-sd-accent"></div>
              <span>Melhor posicionamento no Google</span>
            </li>
            <li className="flex items-center gap-3 text-gray-300">
              <div className="w-2 h-2 rounded-full bg-purple-500"></div>
              <span>Identidade visual coerente e atraente</span>
            </li>
            <li className="flex items-center gap-3 text-gray-300">
              <div className="w-2 h-2 rounded-full bg-pink-500"></div>
              <span>Infraestrutura de TI otimizada</span>
            </li>
          </ul>
        </div>

        <div className="lg:w-1/2 w-full h-[300px] md:h-[400px] bg-sd-900 rounded-2xl p-6 border border-gray-700 shadow-2xl">
            <h3 className="text-white font-semibold mb-4 ml-2">Crescimento de Tráfego (Exemplo)</h3>
            <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data}>
                <defs>
                <linearGradient id="colorTraffic" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0}/>
                </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="name" stroke="#64748b" />
                <YAxis stroke="#64748b" />
                <Tooltip 
                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', color: '#fff' }}
                    itemStyle={{ color: '#38bdf8' }}
                />
                <Area type="monotone" dataKey="traffic" stroke="#0ea5e9" fillOpacity={1} fill="url(#colorTraffic)" />
            </AreaChart>
            </ResponsiveContainer>
        </div>
      </div>
    </section>
  );
};

export default ResultsChart;