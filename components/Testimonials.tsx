import React from 'react';
import { StarIcon } from './icons';

interface Testimonial {
    name: string;
    avatarUrl: string;
    rating: number;
    text: string;
}

const testimonialsData: Testimonial[] = [
    { name: "João Pedro Louro", avatarUrl: "https://i.pravatar.cc/150?u=joao", rating: 5, text: "Entrar no curso foi como descobrir um mapa do tesouro! Uma mina de conhecimento e apoio, com formadores sempre prontos a ajudar. Aprendi muito sobre cortes, negócio e evolução pessoal. Só penso: por que não encontrei este curso antes?" },
    { name: "Jack", avatarUrl: "https://i.pravatar.cc/150?u=jack", rating: 5, text: "Quando me perguntam se estou arrependido de entrar, ESTOU. ESTOU ARREPENDIDO DE NÃO TER ENTRADO MAIS CEDO NO MELHOR CURSO DE BARBEARIA DO MUNDO!!!!!!!!!!!" },
    { name: "Rodrigo Freitas", avatarUrl: "https://i.pravatar.cc/150?u=rodrigo", rating: 5, text: "A DIBARBER é um espaço incrível para quem quer aprender mais sobre barbearia. Sinto que evoluí imenso." },
    { name: "Vambb", avatarUrl: "https://i.pravatar.cc/150?u=vambb", rating: 5, text: "Entrar na Comunidade DIBARBER foi uma das melhores decisões que tomei. O apoio da equipa, a qualidade dos conteúdos e a disponibilidade dos formadores são 5 estrelas." }
];

const Rating: React.FC<{ rating: number }> = ({ rating }) => (
    <div className="flex items-center space-x-0.5">
        {[...Array(rating)].map((_, i) => <StarIcon key={i} className="w-5 h-5 text-yellow-400" />)}
        {[...Array(5 - rating)].map((_, i) => <StarIcon key={i} className="w-5 h-5 text-gray-600" />)}
    </div>
);

const Testimonials: React.FC = () => {
    return (
        <section id="avaliacoes" className="py-16 md:py-24">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div className="text-center lg:text-left">
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-white tracking-tighter mb-6">
                            Não acredite na nossa palavra. <br/> Acredite na deles.
                        </h2>
                        <p className="text-lg text-gray-400 mb-8">
                            Os nossos membros partilham as suas experiências e sucessos, mostrando como as nossas ferramentas e estratégias os ajudaram a alcançar os seus objetivos.
                        </p>
                        <div className="text-center lg:text-left">
                            <div className="text-5xl font-extrabold text-white">MAIS DE 500</div>
                            <div className="text-gray-400 tracking-widest text-lg">TESTEMUNHOS REAIS</div>
                        </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6">
                         {testimonialsData.map((testimonial) => (
                            <div key={testimonial.name} className="bg-[#191D28] p-6 rounded-2xl border border-white/10 space-y-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:border-white/20">
                                <div className="flex items-center space-x-4">
                                    <img src={testimonial.avatarUrl} alt={testimonial.name} className="w-12 h-12 rounded-full object-cover" />
                                    <div>
                                        <h4 className="font-bold text-white text-lg">{testimonial.name}</h4>
                                        <Rating rating={testimonial.rating} />
                                    </div>
                                </div>
                                <p className="text-gray-400 text-[15px] leading-relaxed italic">"{testimonial.text}"</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Testimonials;