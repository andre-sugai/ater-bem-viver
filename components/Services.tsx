
import React from 'react';

interface ServiceCardProps {
  image: string;
  icon: string;
  title: string;
  description: string;
  span?: string;
  showLink?: boolean;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ image, icon, title, description, span = "", showLink = false }) => (
  <div className={`group bg-white dark:bg-slate-800 rounded-[2.5rem] overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 flex flex-col ${span}`}>
    <div className="h-64 overflow-hidden">
      <img alt={title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" src={image} />
    </div>
    <div className="p-8 flex-grow">
      <div className="w-12 h-12 bg-accent/10 rounded-2xl flex items-center justify-center mb-6">
        <span className="material-symbols-outlined text-primary dark:text-accent">{icon}</span>
      </div>
      <h3 className="text-2xl font-bold text-primary dark:text-white mb-4">{title}</h3>
      <p className="text-slate-600 dark:text-slate-400">{description}</p>
      {showLink && (
        <div className="mt-6">
          <a className="text-primary dark:text-accent font-bold inline-flex items-center gap-2 hover:underline" href="#contato">
            Saiba mais <span className="material-icons-round text-sm">arrow_forward</span>
          </a>
        </div>
      )}
    </div>
  </div>
);

const Services: React.FC<{ id: string; images: Record<string, string> }> = ({ id, images }) => {
  return (
    <section id={id} className="py-24 bg-slate-50 dark:bg-slate-900/30 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-3xl lg:text-5xl font-extrabold text-primary dark:text-white mb-6">O que muda para você e sua família?</h2>
          <p className="text-lg text-slate-600 dark:text-slate-400">As Unidades Familiares de Produção Agrária (UFPA) participantes terão acesso gratuito a acompanhamento técnico e ações práticas voltadas ao fortalecimento da produção e da gestão da propriedade:</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <ServiceCard 
            image={images.SERVICE_MUDAS} 
            icon="support_agent" 
            title="Assistência técnica especializada" 
            description="Visitas individuais e acompanhamento contínuo para aprimorar a produção de forma sustentável."
          />
          <ServiceCard 
            image={images.SERVICE_AGROFLORESTA} 
            icon="eco" 
            title="Recuperação do solo e da água" 
            description="Apoio prático para restaurar a fertilidade do solo e melhorar o manejo hídrico, garantindo produtividade no longo prazo."
          />
          <ServiceCard 
            image={images.SERVICE_CAFES} 
            icon="payments" 
            title="Acesso a crédito e mercados" 
            description="Orientação para acesso ao Pronaf e comercialização em programas institucionais, como PAA e PNAE."
          />
          <ServiceCard 
            image={images.SERVICE_BIOINSUMOS} 
            icon="description" 
            title="Regularização documental" 
            description="Apoio na inscrição ou atualização do CAF e em processos que asseguram os direitos da agricultura familiar."
          />
          <ServiceCard 
            image={images.TARGET_AUDIENCE} 
            icon="school" 
            title="Capacitação e troca de saberes" 
            description="Cursos, oficinas práticas, dias de campo e intercâmbios entre agricultoras e agricultores."
          />
          <ServiceCard 
            image={images.VISION} 
            icon="groups" 
            title="Valorização de mulheres e jovens" 
            description="Iniciativas que incentivam o protagonismo feminino e ampliam oportunidades para a permanência da juventude no campo."
          />
          <div className="md:col-span-3 lg:col-start-2 lg:col-span-1">
            <ServiceCard 
              image={images.HERO} 
              icon="storefront" 
              title="Diversificação e geração de renda" 
              description="Incentivo à produção diversificada de alimentos saudáveis, fortalecendo a segurança alimentar e a sustentabilidade econômica das famílias."
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
