import React from 'react';

const FeatureCard = ({ title, description, icon }) => (
  <div className="glass p-8 rounded-lg border-outline/10 hover:border-primary/30 transition-all group">
    <div className="w-12 h-12 bg-surface-container-high rounded-sm mb-6 flex items-center justify-center text-primary group-hover:glow-primary transition-all">
      {icon}
    </div>
    <h3 className="text-headline-lg !text-2xl mb-4 group-hover:text-primary transition-colors">{title}</h3>
    <p className="text-body-md text-on-surface-variant leading-relaxed">
      {description}
    </p>
  </div>
);

const Features = () => {
  return (
    <section className="py-24 px-6 md:px-16">
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
        <div className="max-w-2xl">
          <span className="text-label-sm text-primary mb-4 block">CAPABILITIES</span>
          <h2 className="text-headline-xl">Precision-Engineered for Deep Space</h2>
        </div>
        <p className="text-body-md text-on-surface-variant max-w-sm mb-2">
          Our suite of tools provides a "heads-up display" (HUD) aesthetic that remains professional and scalable.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <FeatureCard 
          title="Cosmic Precision"
          description="Combining the vast mystery of deep space with the rigorous, data-driven accuracy of a flight command center."
          icon={
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="m16 10-4 4-4-4"/></svg>
          }
        />
        <FeatureCard 
          title="Glassmorphic HUD"
          description="High-contrast surfaces, ethereal glowing accents, and ultra-crisp vector geometry for real-time monitoring."
          icon={
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><line x1="3" x2="21" y1="9" y2="9"/><line x1="9" x2="9" y1="21" y2="9"/></svg>
          }
        />
        <FeatureCard 
          title="Luminescent Signals"
          description="Active elements leverage glow states to simulate light-emitting hardware and critical status indicators."
          icon={
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="M20 12h2"/><path d="m19.07 19.07-1.41-1.41"/><path d="M12 22v-2"/><path d="m6.34 17.66-1.41 1.41"/><path d="M2 12h2"/><path d="m7.76 7.76-1.41-1.41"/></svg>
          }
        />
      </div>
    </section>
  );
};

export default Features;
