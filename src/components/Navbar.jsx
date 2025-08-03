import React from 'react';

const Navbar = ({ activeSection, isScrolling }) => {
  const navItems = [
    { id: 'inicio', label: 'Início' },
    { id: 'autor', label: 'Autor' },
    { id: 'leitor', label: 'Leitor' },
    { id: 'colega', label: 'Colega' }
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolling ? 'py-2 bg-black/90 backdrop-blur-sm' : 'py-4 bg-transparent'}`}>
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 rounded-full bg-cyan-500 shadow-[0_0_10px_2px_rgba(6,182,212,0.5)]"></div>
            <span className="font-orbitron font-bold text-cyan-400 text-xl tracking-wider">FAVBOOK</span>
          </div>
          
          <ul className="flex space-x-6">
            {navItems.map((item) => (
              <li key={item.id}>
                <a 
                  href={`#${item.id}`}
                  className={`relative px-3 py-2 font-orbitron text-sm uppercase tracking-wider transition-all
                    ${activeSection === item.id 
                      ? 'text-cyan-400 font-bold' 
                      : 'text-cyan-300/70 hover:text-cyan-300'}`}
                >
                  {item.label}
                  {activeSection === item.id && (
                    <span className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-cyan-400 to-purple-500 shadow-[0_0_8px_1px_rgba(139,92,246,0.5)]"></span>
                  )}
                  <span className="absolute inset-0 border border-cyan-700/30 rounded-md opacity-0 hover:opacity-100 transition-opacity"></span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;