import React from 'react';

const Author = ({ id }) => {
  return (
    <section 
      id={id} 
      className="min-h-screen py-20 flex items-center"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="relative">
            <div className="bg-gray-900 border-2 border-dashed rounded-xl w-full h-96 flex items-center justify-center text-cyan-500">
            <div className="text-center">
                <div className="bg-gray-800 border border-cyan-800/50 rounded-full w-32 h-32 mx-auto mb-4 overflow-hidden">
                <img 
                    src="https://image.tmdb.org/t/p/w235_and_h235_face/xUiNaHIdEVTUF28UvzmaJzwqRbi.jpg" 
                    alt="Ernest Cline" 
                    className="w-full h-full object-cover"
                />
                </div>
                <h3 className="font-orbitron text-2xl text-cyan-400">Ernest Cline</h3>
                <p className="text-cyan-500/80 mt-2">Autor de Jogador Nº 1</p>
            </div>
            </div>
            <div className="absolute top-0 left-0 w-full h-full border border-cyan-500/30 rounded-xl -z-10"></div>
            <div className="absolute -top-4 -right-4 w-full h-full border border-purple-500/20 rounded-xl -z-20"></div>
        </div>
        
        <div>
          <h2 className="text-4xl font-bold mb-8 font-orbitron bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-400">
            O Criador do Oásis
          </h2>
          
          <div className="space-y-6">
            <p className="text-cyan-200/90 leading-relaxed">
              Ernest Cline é um romancista, poeta e roteirista norte-americano, conhecido por sua paixão por cultura pop e tecnologia. Nascido em 1972, Cline cresceu durante a era de ouro dos videogames e desenvolveu uma profunda conexão com a cultura geek que permeia suas obras.
            </p>
            
            <p className="text-cyan-200/90 leading-relaxed">
              Antes de se tornar um autor best-seller, Cline trabalhou como poeta performático e roteirista. Seu roteiro para o filme "Fanboys" (2009) já demonstrava sua afinidade com a cultura pop e o universo nerd.
            </p>
            
            <div className="mt-8">
              <h3 className="font-orbitron text-xl text-cyan-400 mb-4">Outras Obras</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { title: "Armada", year: 2015, desc: "Uma aventura espacial sobre um jovem que descobre que seu jogo favorito é na verdade um simulador de treinamento militar" },
                  { title: "Ready Player Two", year: 2020, desc: "A sequência direta de Jogador Nº 1, explorando novas camadas do universo Oásis" }
                ].map((book, index) => (
                  <div 
                    key={index} 
                    className="bg-black/40 backdrop-blur-sm border border-cyan-800/50 rounded-lg p-4 hover:border-cyan-500/60 transition-colors"
                  >
                    <div className="flex justify-between items-start">
                      <h4 className="font-orbitron text-cyan-400">{book.title}</h4>
                      <span className="text-xs bg-cyan-900/50 px-2 py-1 rounded text-cyan-400">{book.year}</span>
                    </div>
                    <p className="text-sm text-cyan-200/80 mt-2">{book.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Author;