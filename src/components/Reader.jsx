import React from 'react';

const Reader = ({ id }) => {
  return (
    <section 
      id={id} 
      className="min-h-screen py-20 flex items-center"
    >
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4 font-orbitron bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-pink-500">
            PARA QUEM É ESTE LIVRO?
          </h2>
          <div className="w-32 h-1 bg-gradient-to-r from-cyan-500 to-pink-500 mx-auto rounded-full shadow-[0_0_10px_2px_rgba(236,72,153,0.3)]"></div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {[
            { 
              title: "Geração 80s", 
              desc: "Quem cresceu com Atari, NES e filmes de aventura cultuará cada referência",
              icon: "🎮"
            },
            { 
              title: "Fãs de Ficção Científica", 
              desc: "Amantes de universos virtuais, distopias e tecnologias futuristas",
              icon: "🚀"
            },
            { 
              title: "Gamers", 
              desc: "Jogadores que entendem a cultura e a paixão por mundos virtuais",
              icon: "🎯"
            },
            { 
              title: "Nostálgicos Digitais", 
              desc: "Quem sente saudade da era pré-internet e da cultura pop clássica",
              icon: "📼"
            }
          ].map((item, index) => (
            <div 
              key={index} 
              className="bg-black/30 backdrop-blur-sm border border-cyan-800/50 rounded-xl p-6 transition-all hover:border-pink-500/60 hover:shadow-[0_0_20px_2px_rgba(236,72,153,0.2)]"
            >
              <div className="text-4xl mb-4">{item.icon}</div>
              <h3 className="font-orbitron text-xl text-cyan-400 mb-2">{item.title}</h3>
              <p className="text-cyan-200/80">{item.desc}</p>
            </div>
          ))}
        </div>
        
        <div className="text-center">
          <div className="inline-block border border-cyan-700/50 rounded-lg p-6 bg-black/40 backdrop-blur-sm max-w-2xl mx-auto">
            <h3 className="font-orbitron text-2xl text-cyan-400 mb-4">O Chamado do Oásis</h3>
            <p className="text-cyan-200/90 leading-relaxed mb-6">
              "Jogador Nº 1" não é apenas um livro - é uma viagem no tempo para a infância digital, uma celebração da cultura geek e um lembrete de que a fantasia pode ser tão real quanto decidimos que ela seja. Se você já perdeu horas em mundos virtuais ou se emocionou com heróis improváveis, esta história foi escrita para você.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Reader;