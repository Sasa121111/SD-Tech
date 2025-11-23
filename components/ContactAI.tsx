import React from 'react';
import { ArrowRightIcon } from './Icons';

const ContactAI: React.FC = () => {
  return (
    <section id="contact" className="py-20 relative overflow-hidden">
        {/* Decorative background for section */}
        <div className="absolute inset-0 bg-gradient-to-b from-sd-900 to-sd-800 -z-10"></div>
        
        {/* Glow effects */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-sd-accent/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>

        <div className="max-w-4xl mx-auto px-4 relative z-10">
            <div className="text-center mb-12">
                <span className="inline-block py-1 px-3 rounded-full bg-sd-accent/10 text-sd-accent border border-sd-accent/20 text-xs font-bold tracking-wider mb-4 uppercase">
                    Vamos Conversar?
                </span>
                <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Solicite seu Projeto</h2>
                <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                    Preencha o formulário abaixo. Nossa equipe especializada em TI analisará sua necessidade e retornará rapidamente.
                </p>
            </div>

            <div className="bg-sd-800/50 backdrop-blur-md border border-gray-700 rounded-3xl p-6 md:p-10 shadow-2xl relative overflow-hidden">
                
                <form 
                    action="https://formsubmit.co/sasadjabi@gmail.com" 
                    method="POST" 
                    className="space-y-6"
                    target="_blank"
                >
                    {/* Configurações do FormSubmit */}
                    <input type="hidden" name="_subject" value="Novo Contato via Site SD Tech" />
                    <input type="hidden" name="_template" value="table" />
                    <input type="hidden" name="_captcha" value="false" />
                    {/* Oculta o campo Honeypot para evitar spam */}
                    <input type="text" name="_honey" style={{display: 'none'}} />

                    <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label htmlFor="name" className="text-sm font-medium text-gray-300 ml-1">Nome Completo</label>
                            <input 
                                required 
                                type="text" 
                                id="name"
                                name="name"
                                className="w-full bg-sd-900/80 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:ring-2 focus:ring-sd-accent focus:border-transparent outline-none transition-all duration-300 hover:border-gray-600" 
                                placeholder="Ex: João Silva" 
                            />
                        </div>
                        <div className="space-y-2">
                            <label htmlFor="email" className="text-sm font-medium text-gray-300 ml-1">Email Profissional</label>
                            <input 
                                required 
                                type="email" 
                                id="email"
                                name="email"
                                className="w-full bg-sd-900/80 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:ring-2 focus:ring-sd-accent focus:border-transparent outline-none transition-all duration-300 hover:border-gray-600" 
                                placeholder="joao@empresa.com" 
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label htmlFor="service" className="text-sm font-medium text-gray-300 ml-1">Área de Interesse</label>
                        <select 
                            id="service"
                            name="service"
                            className="w-full bg-sd-900/80 border border-gray-700 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-sd-accent focus:border-transparent outline-none transition-all duration-300 cursor-pointer hover:border-gray-600 appearance-none"
                        >
                            <option value="Sites e Sistemas">Criação de Sites e Sistemas</option>
                            <option value="Consultoria TI">Consultoria de Equipamentos de TI</option>
                            <option value="Branding">Identidade Visual e Branding</option>
                            <option value="Marketing e SEO">Marketing Digital e SEO</option>
                            <option value="Outros">Outro Assunto</option>
                        </select>
                    </div>

                    <div className="space-y-2">
                        <label htmlFor="message" className="text-sm font-medium text-gray-300 ml-1">Detalhes do Projeto</label>
                        <textarea 
                            required 
                            id="message"
                            name="message"
                            rows={4} 
                            className="w-full bg-sd-900/80 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:ring-2 focus:ring-sd-accent focus:border-transparent outline-none transition-all duration-300 hover:border-gray-600 resize-none" 
                            placeholder="Conte um pouco sobre o que você precisa..."
                        ></textarea>
                    </div>

                    <button 
                        type="submit" 
                        className="w-full bg-gradient-to-r from-sd-accent to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold py-4 rounded-xl shadow-lg shadow-blue-500/20 transform transition-all duration-300 hover:-translate-y-1 active:scale-95 flex items-center justify-center gap-2 group"
                    >
                        Enviar Solicitação 
                        <ArrowRightIcon className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </button>
                    
                    <p className="text-center text-gray-500 text-xs mt-4">
                        Seus dados estão protegidos. Entraremos em contato em até 24h úteis.
                    </p>
                </form>
            </div>
        </div>
    </section>
  );
};

export default ContactAI;