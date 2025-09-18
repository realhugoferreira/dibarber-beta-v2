import React, { useState, useEffect } from 'react';
import { MenuIcon, XIcon } from './icons';

const navLinks = [
    { href: "#inicio", label: "Início" },
    { href: "#vantagens", label: "Vantagens" },
    { href: "#avaliacoes", label: "Avaliações" },
    { href: "#planos", label: "Planos" },
    { href: "#faq", label: "FAQ" },
];

const Header: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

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
        setIsOpen(false);
    };

    return (
        <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled || isOpen ? 'bg-[#08090E]/80 backdrop-blur-lg border-b border-white/10' : 'bg-transparent'}`}>
            <div className="container mx-auto px-6">
                <div className="flex items-center justify-between h-20">
                    <a href="#inicio" onClick={(e) => handleLinkClick(e, "#inicio")} className="text-2xl font-bold text-white tracking-wider">
                        DIBARBER
                    </a>

                    <nav className="hidden md:flex items-center space-x-8">
                        {navLinks.map((link) => (
                            <a key={link.href} href={link.href} onClick={(e) => handleLinkClick(e, link.href)} className="text-gray-300 hover:text-white transition-colors">
                                {link.label}
                            </a>
                        ))}
                    </nav>

                    <div className="hidden md:block">
                        <a href="#planos" onClick={(e) => handleLinkClick(e, "#planos")} className="bg-blue-600 text-white font-bold px-6 py-2.5 rounded-lg transition-colors hover:bg-blue-500">
                            Começar
                        </a>
                    </div>

                    <div className="md:hidden">
                        <button onClick={() => setIsOpen(!isOpen)} className="text-white">
                            {isOpen ? <XIcon className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            <div className={`md:hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-screen py-4' : 'max-h-0'} overflow-hidden`}>
                <nav className="flex flex-col items-center space-y-4 px-6">
                    {navLinks.map((link) => (
                        <a key={link.href} href={link.href} onClick={(e) => handleLinkClick(e, link.href)} className="text-gray-300 hover:text-white transition-colors text-lg">
                            {link.label}
                        </a>
                    ))}
                     <a href="#planos" onClick={(e) => handleLinkClick(e, "#planos")} className="w-full text-center mt-4 bg-blue-600 text-white font-bold px-6 py-3 rounded-lg transition-colors hover:bg-blue-500">
                        Começar
                    </a>
                </nav>
            </div>
        </header>
    );
};

export default Header;