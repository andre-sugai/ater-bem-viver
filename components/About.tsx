
import React from 'react';

interface AboutProps {
  id: string;
  images: Record<string, string>;
}

const About: React.FC<AboutProps> = ({ id, images }) => {
  return (
    <section id={id} className="py-24 bg-background-light dark:bg-background-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-2 gap-20 items-center">
          <div className="relative">
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-accent/20 rounded-full blur-3xl"></div>
            <img alt="Equipe Cabeceira e Visão" className="rounded-[3rem] shadow-2xl relative z-10 w-full object-cover aspect-[4/3]" src={images.ABOUT} />
            <div className="absolute -bottom-8 -right-8 bg-white dark:bg-slate-800 p-8 rounded-3xl shadow-xl z-20 max-w-xs border border-slate-100 dark:border-slate-700 hidden md:block">
              <p className="text-primary dark:text-accent font-bold text-lg mb-2">Compromisso Regenerativo</p>
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">Transformando a cafeicultura através da ciência e do respeito à terra.</p>
            </div>
          </div>
          <div>
            <span className="text-accent font-bold tracking-widest uppercase text-sm">Objetivo do Projeto</span>
            <h2 className="text-4xl lg:text-6xl font-extrabold text-primary dark:text-white mt-4 mb-8">Qual é o objetivo do projeto?</h2>
            <div className="space-y-6 text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
              <p>
                O ATER Bem Viver busca ampliar a autonomia produtiva e econômica das famílias agricultoras, apoiando a transição agroecológica e a regeneração dos solos.
              </p>
              <p>
                A proposta é reduzir a dependência de insumos externos e fortalecer a produção de alimentos saudáveis, contribuindo para a segurança alimentar, a geração de renda e o uso sustentável dos recursos naturais.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
