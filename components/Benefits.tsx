
import React from 'react';
import { BookOpenIcon, ScissorsIcon, SmileIcon, BriefcaseIcon, PhoneIcon, ClockIcon } from './icons';

interface Benefit {
    icon: React.ComponentType<{ className?: string }>;
    title: string;
    description: string;
}

const benefitsData: Benefit[] = [
    {
        icon: BookOpenIcon,
        title: "Programa Completo",
        description: "Aprende do zero a entrar no mundo da barbearia. Acede a aulas sobre cortes, barba, produtos e muito mais."
    },
    {
        icon: ScissorsIcon,
        title: "Técnicas Modernas",
        description: "Dentro do curso temos as técnicas mais atuais, quer seja sobre cortes, finalizações ou tendências de mercado."
    },
    {
        icon: SmileIcon,
        title: "Ideal para Principiantes",
        description: "Aprende a cortar cabelo e a gerir o teu negócio, independentemente da tua experiência."
    },
    {
        icon: BriefcaseIcon,
        title: "Ferramentas de Gestão",
        description: "Acede às melhores ferramentas do mercado. Desde gestão de clientes a marketing para o teu negócio."
    },
    {
        icon: PhoneIcon,
        title: "Comunidade Exclusiva",
        description: "Tem acesso a uma comunidade de barbeiros onde podes tirar dúvidas, partilhar trabalhos e fazer networking."
    },
    {
        icon: ClockIcon,
        title: "Suporte 24h",
        description: "Estamos sempre disponíveis para te ajudar, 24 horas por dia, 7 dias por semana."
    }
];

const Benefits: React.FC = () => {
    return (
        <section id="vantagens" className="py-16 md:py-24 bg-[#10121A]">
             <div className="container mx-auto px-6">
                <div className="text-center max-w-3xl mx-auto mb-16">
                     <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-white tracking-tighter">
                        Uma transformação completa, não apenas um curso.
                    </h2>
                    <p className="mt-4 text-lg text-gray-400">
                        Ganha uma vantagem no mercado com ferramentas e conhecimento exclusivo, desenhado para o teu sucesso.
                    </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {benefitsData.map((benefit, index) => (
                         <div key={index} className="bg-[#191D28] p-8 rounded-2xl border border-white/10 transition-all duration-300 hover:border-blue-500/50 hover:-translate-y-2 hover:bg-gradient-to-br from-[#191D28] to-[#1F253A]">
                             <div className="mb-6 inline-block p-4 rounded-full bg-blue-600/10 text-blue-500 shadow-lg shadow-blue-600/20">
                                <benefit.icon className="h-8 w-8" />
                            </div>
                            <h3 className="text-2xl font-bold text-white mb-3">{benefit.title}</h3>
                            <p className="text-gray-400 leading-relaxed">{benefit.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Benefits;