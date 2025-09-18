import React from 'react';
import { ShieldCheckIcon, UsersIcon } from './icons';

const Hero: React.FC = () => {
  return (
    <section id="inicio" className="relative text-center py-24 md:py-32 lg:py-40 overflow-hidden">
      <div 
        className="absolute inset-0 opacity-50"
        style={{
          backgroundImage: 'conic-gradient(from 180deg at 50% 70%, #08090E, #0c2e6b, #08090E)'
        }}
      ></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="inline-flex items-center bg-blue-500/10 border border-blue-500/30 rounded-full px-4 py-1.5 text-sm text-blue-300 mb-6">
          <span className="bg-blue-500 text-white text-xs font-bold mr-3 px-2 py-0.5 rounded-full">NOVO</span>
          <span>A VERSÃO 2.0 DO CURSO COMPLETO</span>
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-2" fill="none" viewBox="0 0 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
          </svg>
        </div>
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white tracking-tighter leading-tight mb-6">
          Domina a Arte da Barbearia <br/> a Partir de Casa
        </h1>
        <p className="max-w-3xl mx-auto text-lg md:text-xl text-gray-400 mb-10">
          Descobre o método comprovado para criar, gerir e escalar a tua própria barbearia. Transforma a tua paixão em lucro real com o nosso programa passo a passo!
        </p>
        <a 
          href="#planos" 
          className="bg-blue-600 text-white font-bold text-lg px-10 py-4 rounded-xl shadow-[0_0_30px] shadow-blue-600/50 transition-all duration-300 hover:bg-blue-500 hover:shadow-blue-500/70 transform hover:-translate-y-1"
        >
          Quero ser um DIBARBER!
        </a>
        <div className="mt-8 flex items-center justify-center space-x-6 text-sm text-gray-400">
            <div className="flex items-center space-x-2">
                <ShieldCheckIcon className="w-5 h-5 text-green-400" />
                <span>Garantia de 15 dias</span>
            </div>
            <div className="flex items-center space-x-2">
                <UsersIcon className="w-5 h-5 text-blue-400" />
                <span>+500 alunos de sucesso</span>
            </div>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 w-full h-40 bg-gradient-to-t from-[#08090E] to-transparent"></div>
    </section>
  );
};

export default Hero;