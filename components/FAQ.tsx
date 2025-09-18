
import React, { useState } from 'react';
import { PlusIcon } from './icons';

interface FAQItemProps {
    question: string;
    answer: string;
}

const FAQItem: React.FC<FAQItemProps> = ({ question, answer }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="border-b border-white/10">
            <button
                className={`w-full flex justify-between items-center text-left py-6 px-6 rounded-t-lg transition-colors duration-300 ${isOpen ? 'bg-white/5' : ''}`}
                onClick={() => setIsOpen(!isOpen)}
            >
                <span className="text-lg font-medium text-white">{question}</span>
                <PlusIcon className={`w-6 h-6 text-gray-400 transition-transform duration-300 ${isOpen ? 'rotate-45' : ''}`} />
            </button>
            <div
                className={`grid transition-all duration-500 ease-in-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
            >
                <div className="overflow-hidden">
                    <p className="px-6 pb-6 text-gray-400">{answer}</p>
                </div>
            </div>
        </div>
    );
};

const FAQ: React.FC = () => {
    const faqData = [
        { question: "Qual o valor recomendado para investir em material?", answer: "Recomendamos um investimento inicial entre 150€ a 300€ para um kit de qualidade que te permitirá realizar todos os cortes ensinados no curso e atender os teus primeiros clientes." },
        { question: "O lucro é garantido?", answer: "Não podemos garantir lucros, pois o teu sucesso dependerá do teu esforço, dedicação e da aplicação das técnicas ensinadas. No entanto, fornecemos todas as ferramentas e conhecimentos para maximizar o teu potencial de ganhos." },
        { question: "O curso inclui algum tipo de certificado?", answer: "Sim, no final do curso, após a conclusão de todos os módulos e avaliações, receberás um certificado de conclusão digital que comprova as tuas novas competências." },
        { question: "Existe uma política de devolução?", answer: "Sim, temos uma garantia de satisfação de 15 dias. Se dentro desse período, seguires os nossos termos e não sentires que o curso é para ti, devolvemos 100% do teu dinheiro." },
        { question: "Sobre que tipo de cortes e técnicas dão formação?", answer: "O curso abrange uma vasta gama de técnicas, desde os cortes clássicos como o 'pompadour' e 'buzz cut', até às tendências mais modernas como 'fade', 'taper' e designs com máquina. Também ensinamos técnicas de tesoura, estilização e cuidados com a barba." },
        { question: "Existe Aconselhamento financeiro?", answer: "O curso inclui módulos sobre a gestão financeira do teu negócio de barbearia, como definir preços, controlar despesas e maximizar lucros. No entanto, não fornecemos aconselhamento financeiro pessoal ou de investimento." }
    ];

    return (
        <section id="faq" className="py-16 md:py-24 relative overflow-hidden">
            <div className="absolute inset-0" style={{backgroundImage: 'radial-gradient(circle at top left, rgba(37, 99, 235, 0.1), transparent 30%), radial-gradient(circle at bottom right, rgba(37, 99, 235, 0.1), transparent 30%)'}}></div>
            <div className="container mx-auto px-6 relative">
                 <div className="text-center max-w-2xl mx-auto mb-16">
                     <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-white tracking-tighter">
                        Tens dúvidas?
                    </h2>
                    <p className="mt-4 text-lg text-gray-400">
                       Encontras aqui as respostas para as perguntas mais comuns.
                    </p>
                </div>

                <div className="max-w-3xl mx-auto bg-[#191D28] rounded-2xl border border-white/10 overflow-hidden">
                    {faqData.map((item, index) => (
                        <FAQItem key={index} question={item.question} answer={item.answer} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FAQ;