import React from 'react';
import { TwitterIcon, InstagramIcon, FacebookIcon } from './icons';

const socialLinks = [
    { Icon: InstagramIcon, href: "#" },
    { Icon: TwitterIcon, href: "#" },
    { Icon: FacebookIcon, href: "#" },
];

const footerLinks = [
    { href: "#inicio", label: "Início" },
    { href: "#vantagens", label: "Vantagens" },
    { href: "#avaliacoes", label: "Avaliações" },
    { href: "#planos", label: "Planos" },
    { href: "#faq", label: "FAQ" },
];

const Footer: React.FC = () => {
    const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
        e.preventDefault();
        const targetElement = document.querySelector(href);
        if (targetElement) {
            const headerOffset = 80; // height of the sticky header
            const elementPosition = targetElement.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      
            window.scrollTo({
              top: offsetPosition,
              behavior: "smooth"
            });
        }
    };

    return (
        <footer className="bg-[#10121A] border-t border-white/10 py-16">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
                    <div>
                        <a href="#inicio" onClick={(e) => handleLinkClick(e, '#inicio')} className="text-2xl font-bold text-white tracking-wider mx-auto md:mx-0 inline-block">
                           DIBARBER
                        </a>
                        <p className="text-gray-400 mt-4 max-w-xs mx-auto md:mx-0">
                            Transforma a tua paixão em lucro real com o nosso programa passo a passo.
                        </p>
                    </div>

                    <div className="md:col-span-2">
                        <div className="grid grid-cols-2 gap-8">
                            <div>
                                <h4 className="font-bold text-white mb-4 tracking-wide">Curso</h4>
                                <ul className="space-y-3">
                                    {footerLinks.map(link => (
                                        <li key={link.href}><a href={link.href} onClick={(e) => handleLinkClick(e, link.href)} className="text-gray-400 hover:text-white transition-colors">{link.label}</a></li>
                                    ))}
                                </ul>
                            </div>
                             <div>
                                <h4 className="font-bold text-white mb-4 tracking-wide">Redes Sociais</h4>
                                <div className="flex justify-center md:justify-start space-x-4">
                                    {socialLinks.map(({ Icon, href }, index) => (
                                        <a key={index} href={href} className="text-gray-400 hover:text-white transition-colors">
                                            <Icon className="w-6 h-6" />
                                        </a>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mt-12 pt-8 border-t border-white/10 text-center text-gray-500 text-sm">
                    <p>&copy; {new Date().getFullYear()} DIBARBER. Todos os direitos reservados.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;