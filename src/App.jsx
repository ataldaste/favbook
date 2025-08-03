import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar.jsx';
import Author from './components/Author.jsx';
import Reader from './components/Reader.jsx';
import Colleague from './components/Colleague.jsx';
import Hero from './components/Hero.jsx';


function App() {
  const [activeSection, setActiveSection] = useState('inicio');
  const [isScrolling, setIsScrolling] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolling(true);
      clearTimeout(window.scrollTimer);
      window.scrollTimer = setTimeout(() => setIsScrolling(false), 100);
      
      const sections = document.querySelectorAll('section');
      sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (window.scrollY >= sectionTop - 100) {
          setActiveSection(section.id);
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-black text-cyan-100 font-sans">
      {/* Efeitos de fundo */}
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-grid-pattern opacity-20"></div>
        <div className="absolute inset-0 bg-gradient-to-br from-transparent via-cyan-900/10 to-transparent"></div>
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/3 right-1/4 w-64 h-64 bg-purple-500/5 rounded-full blur-3xl animate-pulse"></div>
      </div>
      
      <Navbar activeSection={activeSection} isScrolling={isScrolling} />
      
      <main className="relative z-10 max-w-6xl mx-auto px-4 pt-24 pb-20">
        <Hero id="inicio" />
        <Author id="autor" />
        <Reader id="leitor" />
        <Colleague id="colega" />
      </main>
      
      <footer className="text-center py-8 bg-black/80 backdrop-blur-sm">
        <p className="text-cyan-400 text-sm">
          &copy; 2025 Jogador Nº 1. Todos os direitos reservados.
        </p>
        </footer>
    </div>
  );
}

export default App;