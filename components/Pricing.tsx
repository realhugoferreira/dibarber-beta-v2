import React from 'react';
import { ShieldCheckIcon } from './icons';

const PricingCard: React.FC<{
    plan: string;
    description: string;
    price: string;
    period: string;
    initialFee?: string;
    highlight?: boolean;
    tag?: string;
    badge?: string;
    buttonText?: string;
}> = ({ plan, description, price, period, initialFee, highlight = false, tag, badge, buttonText = "Começa Agora" }) => {
    const cardClasses = highlight
        ? "bg-blue-600/10 border-blue-500 ring-2 ring-blue-500"
        : "bg-gradient-to-b from-[#2a2f42] to-[#191D28] border-white/10";
    const buttonClasses = highlight
        ? "bg-blue-600 text-white shadow-[0_0_20px] shadow-blue-600/50 hover:bg-blue-500"
        : "bg-white text-black hover:bg-gray-200";

    return (
        <div className={`relative p-8 rounded-2xl border ${cardClasses} flex flex-col items-center text-center transform transition-all duration-300 hover:scale-105`}>
            {highlight && <div className="absolute -top-4 bg-gradient-to-r from-blue-500 to-cyan-400 text-white text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider">Mais Popular</div>}
            {tag && <div className="absolute top-5 right-5 bg-yellow-400 text-black text-xs font-bold px-3 py-1 rounded-full">{tag}</div>}
            {badge && <div className="absolute top-5 right-5 bg-cyan-400 text-black text-xs font-bold px-3 py-1 rounded-full">{badge}</div>}
            
            <div className="w-12 h-2.5 bg-gray-700 rounded-full mb-6"></div>

            <h3 className="text-2xl font-bold text-white mb-2">{plan}</h3>
            <p className="text-gray-400 mb-6 min-h-[40px]">{description}</p>
            
            <div className="mb-8 text-center">
                <span className="text-5xl font-extrabold text-white tracking-tighter">{price}</span>
                <p className="text-gray-400 font-medium mt-1">{period}</p>
            </div>

            {initialFee && <p className="text-gray-400 mb-8 text-lg">{initialFee}</p>}

            <a href="#" className={`w-full py-3 rounded-lg font-bold transition-all duration-300 ${buttonClasses}`}>
                {buttonText}
            </a>
        </div>
    );
};

const Pricing: React.FC = () => {
    return (
        <section id="planos" className="py-16 md:py-24 bg-[#10121A]">
            <div className="container mx-auto px-6">
                <div className="text-center max-w-2xl mx-auto mb-16">
                     <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-white tracking-tighter">
                        Escolhe o plano ideal para ti.
                    </h2>
                    <p className="mt-4 text-lg text-gray-400">
                        Tens acesso a tudo o que precisas para começar a tua jornada hoje mesmo!
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                    <PricingCard 
                        plan="Curso DIBARBER"
                        description="Acesso vitalício a todo o conteúdo do curso, comunidade e atualizações."
                        price="250€"
                        period="Pagamento Único"
                        buttonText="Comprar Curso"
                    />
                    <PricingCard 
                        plan="Mentoria DIBARBER"
                        description="Todo o conteúdo do curso, mais uma mentoria 1:1 de 1h30 e acesso a produtos exclusivos."
                        price="830€"
                        period="Pagamento Único"
                        highlight={true}
                        tag="Acelera o teu sucesso"
                        buttonText="Agendar Mentoria"
                    />
                </div>

                <div className="mt-16 max-w-4xl mx-auto bg-gradient-to-r from-green-500/10 via-cyan-500/10 to-blue-500/10 border border-white/10 rounded-2xl p-8 flex flex-col sm:flex-row items-center text-center sm:text-left gap-6">
                    <ShieldCheckIcon className="w-24 h-24 sm:w-16 sm:h-16 text-green-400 flex-shrink-0" />
                    <div>
                        <h4 className="text-xl font-bold text-white mb-1">Garantia de Satisfação de 15 Dias</h4>
                        <p className="text-gray-300">
                            Se não fizeres um corte bem sucedido durante 15 dias de acordo com os nossos termos, damos-te 100% do dinheiro de volta. Sem perguntas.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Pricing;