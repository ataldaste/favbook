import React from 'react';

const Colleague = ({ id }) => {
  return (
    <section 
      id={id} 
      className="min-h-screen py-20 flex items-center bg-transparent"
    >
      <div className="max-w-6xl mx-auto w-full px-4 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        

        <div className="relative">
          <div className="bg-gray-900 border-2 border-dashed rounded-xl w-full h-96 flex items-center justify-center text-cyan-500">
            <div className="text-center">
              <div className="bg-gray-800 border border-purple-800/50 rounded-full w-32 h-32 mx-auto mb-4 overflow-hidden flex items-center justify-center">
                <img
                  src="../src/assets/moises.jpg"
                  alt="Moisés Corrêa" >
                </img> 
              </div>
              <h3 className="font-orbitron text-2xl text-cyan-400">Moisés Corrêa</h3>
              <p className="text-cyan-500/80 mt-2">Apresentador de Jogador Nº 1</p>
            </div>
          </div>
          <div className="absolute top-0 left-0 w-full h-full border border-cyan-500/30 rounded-xl -z-10"></div>
          <div className="absolute -top-4 -right-4 w-full h-full border border-purple-500/20 rounded-xl -z-20"></div>
        </div>

        {/* Texto sobre o colega */}
        <div>
          <h2 className="text-4xl font-bold mb-6 font-orbitron bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-400">
            SOBRE O MOISÉS
          </h2>
          <div className="w-48 h-1 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-full shadow-[0_0_10px_2px_rgba(139,92,246,0.3)] mb-8"></div>

          <p className="text-cyan-200/90 leading-relaxed mb-6 text-lg">
            Moisés Corrêa é um grande (mas não necessariamente alto) amigo, desenvolvedor fullstack, e uma das pessoas mais inteligentes que eu conheço – por mais inacreditável que pareça.
          </p>

          <p className="text-cyan-200/80 leading-relaxed mb-6 text-base">
            Seu conhecimento impressionante sobre hardware, frontend e tudo que envolve tecnologia faz parecer que ele foi treinado pela OpenAI. Sim, o Moisés é basicamente um ChatGPT ambulante, com a vantagem de que ele também entende de plantas e sabe regar suculentas.
          </p>

          <p className="text-cyan-200/70 italic mb-8">
            infelizmente, é meu melhor amigo, então não posso falar mal dele. Mas se você o conhecer, vai entender por que ele é tão especial.
          </p>

          <div className="bg-gradient-to-r from-cyan-700/30 to-purple-700/30 p-1 rounded-lg inline-block">
            <div className="bg-black/80 py-4 px-8 rounded-lg">
              <p className="font-mono text-cyan-400 text-sm">
                “:P”
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Colleague;
