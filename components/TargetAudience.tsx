
import React from 'react';

interface TargetAudienceProps {
  id?: string;
  images: Record<string, string>;
}

const TargetAudience: React.FC<TargetAudienceProps> = ({ id, images }) => {
  return (
    <section id={id} className="py-24 bg-background-light dark:bg-background-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-accent/10 dark:bg-slate-800/50 rounded-[3rem] p-10 lg:p-20 flex flex-col lg:flex-row gap-16 items-center">
          <div className="flex-1">
            <h2 className="text-3xl lg:text-5xl font-extrabold text-primary dark:text-white mb-10">Onde o projeto acontece?</h2>
            <p className="text-lg text-slate-600 dark:text-slate-400 mb-6">
              O ATER Bem Viver foi estruturado para atuar de forma territorializada, garantindo proximidade, eficiência técnica e impacto local nas comunidades atendidas. As ações de assistência técnica e extensão rural serão realizadas nos seguintes municípios e comunidades:
            </p>
            <ul className="space-y-4">
              <li className="flex items-start gap-4">
                <span className="material-icons-round text-primary dark:text-accent mt-1">location_on</span>
                <span className="text-lg"><strong>Araraquara:</strong> Assentamentos Monte Alegre e Bela Vista do Chibarro</span>
              </li>
              <li className="flex items-start gap-4">
                <span className="material-icons-round text-primary dark:text-accent mt-1">location_on</span>
                <span className="text-lg"><strong>Ribeirão Preto:</strong> PDS da Barra</span>
              </li>
              <li className="flex items-start gap-4">
                <span className="material-icons-round text-primary dark:text-accent mt-1">location_on</span>
                <span className="text-lg"><strong>Serra Azul:</strong> Assentamento Sepé Tiaraju</span>
              </li>
              <li className="flex items-start gap-4">
                <span className="material-icons-round text-primary dark:text-accent mt-1">location_on</span>
                <span className="text-lg"><strong>Orlândia:</strong> Comunidade Aparecida Segura</span>
              </li>
              <li className="flex items-start gap-4">
                <span className="material-icons-round text-primary dark:text-accent mt-1">location_on</span>
                <span className="text-lg"><strong>São Carlos:</strong> Capão das Antas, Nova São Carlos e Santa Helena</span>
              </li>
              <li className="flex items-start gap-4">
                <span className="material-icons-round text-primary dark:text-accent mt-1">location_on</span>
                <span className="text-lg"><strong>Pradópolis e Jaboticabal:</strong> Córrego Rico</span>
              </li>
              <li className="flex items-start gap-4">
                <span className="material-icons-round text-primary dark:text-accent mt-1">location_on</span>
                <span className="text-lg"><strong>Descalvado:</strong> Aurora, 21 de Dezembro e 2 de Janeiro</span>
              </li>
            </ul>
          </div>
          <div className="flex-1 w-full max-w-md">
            <img alt="Farmer touching soil" className="rounded-3xl shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500 w-full object-cover aspect-square" src={images.TARGET_AUDIENCE} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default TargetAudience;
