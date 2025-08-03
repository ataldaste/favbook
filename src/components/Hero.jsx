import React from 'react';

const Hero = ({ id }) => {
  return (
    <section 
      id={id} 
      className="min-h-screen flex items-center justify-center py-20 px-4"
    >
      <div className="text-center max-w-4xl">
        <div className="mb-10">
          <div className="inline-block px-4 py-1 bg-cyan-900/20 border border-cyan-700/50 rounded-full text-cyan-400 text-sm mb-6 font-orbitron">
            O JOGO COMEÇOU
          </div>

          <h1 className="text-6xl md:text-8xl font-bold mb-6 font-orbitron tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-500">
            JOGADOR Nº 1
          </h1>

          <div className="w-48 h-1 bg-gradient-to-r from-cyan-500 to-purple-600 mx-auto mb-8 rounded-full shadow-[0_0_15px_2px_rgba(139,92,246,0.5)]"></div>

          <p className="text-xl md:text-2xl text-cyan-200/90 mb-6 max-w-2xl mx-auto leading-relaxed">
            Bem-vindo ao Oásis – um universo virtual onde a realidade é limitada apenas pela sua imaginação.
            A busca pelo Easter Egg começou. Você está preparado?
          </p>

          <p className="text-lg text-cyan-200/70 mb-10 max-w-3xl mx-auto leading-relaxed">
            Publicado em 2011 por Ernest Cline, <strong className="text-cyan-300">Jogador Nº 1</strong> é uma ode à cultura pop dos anos 80, combinando tecnologia, nostalgia e crítica social em uma história eletrizante. O protagonista Wade Watts enfrenta desafios tanto no mundo real quanto no virtual para herdar o legado do criador do Oásis. Uma aventura que redefiniu a ficção científica contemporânea.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {[
            { 
              title: "Mundo Virtual", 
              desc: "Um universo paralelo repleto de mundos temáticos, escolas, jogos e segredos – acessado com apenas um visor e luvas." 
            },
            { 
              title: "Caça ao Tesouro", 
              desc: "Wade e outros caçadores enfrentam desafios mortais para encontrar três chaves escondidas que levam ao Easter Egg e a uma herança bilionária." 
            },
            { 
              title: "Cultura Pop", 
              desc: "De Atari a DeLoreans, de Pac-Man a Monty Python: o livro é um mergulho nostálgico nos clássicos dos anos 80 e no impacto deles na tecnologia." 
            }
          ].map((item, index) => (
            <div 
              key={index} 
              className="bg-black/30 backdrop-blur-sm border border-cyan-800/50 rounded-xl p-6 transition-all hover:border-cyan-500/60 hover:shadow-[0_0_20px_2px_rgba(6,182,212,0.2)]"
            >
              <h3 className="font-orbitron text-cyan-400 text-xl mb-3">{item.title}</h3>
              <p className="text-cyan-200/80 text-sm">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 text-cyan-400 italic text-sm max-w-xl mx-auto">
          “As pessoas vinham para o Oásis por todos os motivos imagináveis. Mas ficavam porque finalmente encontravam aquilo que estavam procurando.”
        </div>

        <div className="mt-10 animate-bounce">
          <div className="w-8 h-12 rounded-full border-2 border-cyan-500/50 mx-auto relative">
            <div className="w-2 h-2 bg-cyan-400 rounded-full absolute top-2 left-1/2 -translate-x-1/2 animate-scroll"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
