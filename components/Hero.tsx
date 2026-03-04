
import React from 'react';

interface HeroProps {
  id: string;
  images: Record<string, string>;
}

const Hero: React.FC<HeroProps> = ({ id, images }) => {
  return (
    <section id={id} className="relative pt-16 pb-24 lg:pt-32 lg:pb-40 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/5 dark:bg-accent/5 rounded-l-full blur-3xl transform translate-x-1/4"></div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="lg:grid lg:grid-cols-12 lg:gap-16 items-center">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 bg-accent/20 text-primary dark:text-accent px-4 py-1.5 rounded-full text-sm font-bold mb-6">
              <span className="flex h-2 w-2 rounded-full bg-primary dark:bg-accent animate-pulse"></span>
              ATER Bem Viver
            </div>
            <h1 className="text-5xl lg:text-7xl font-extrabold text-primary dark:text-white leading-[1.1] mb-8">
              Autonomia e sustentabilidade no <span className="text-accent">campo</span>.
            </h1>
            <p className="text-xl text-slate-600 dark:text-slate-300 mb-10 max-w-2xl leading-relaxed">
              O ATER Bem Viver, realizado pela Cabeceira, tem o propósito de fortalecer a agricultura familiar por meio da união entre conhecimento técnico, saberes locais e cuidado com a natureza. O projeto apoia famílias agricultoras na construção de sistemas produtivos mais sustentáveis, resilientes e economicamente viáveis, promovendo qualidade de vida no campo e conservação dos biomas Cerrado e Mata Atlântica.
            </p>
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
              <a 
                className="w-full sm:w-auto text-center bg-primary dark:bg-accent text-white dark:text-primary text-lg font-bold px-8 py-5 rounded-2xl hover:scale-105 transition-transform shadow-xl shadow-primary/20 dark:shadow-accent/10" 
                href="#objetivo"
              >
                Conheça o Projeto
              </a>
            </div>
          </div>
          <div className="mt-16 lg:mt-0 lg:col-span-5 relative">
            <div className="relative rounded-[3rem] overflow-hidden shadow-2xl border-4 border-white dark:border-slate-800">
              <img alt="Beautiful Coffee Plantation" className="w-full aspect-square object-cover" src={images.HERO} />

            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
