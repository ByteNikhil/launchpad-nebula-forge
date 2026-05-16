import React from 'react';

const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 px-6 md:px-16 flex flex-col items-center text-center overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/20 blur-[120px] rounded-full" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-secondary/10 blur-[120px] rounded-full" />

      <div className="text-label-sm px-4 py-1 border border-primary/30 rounded-full mb-8 bg-primary/5 text-primary flex items-center gap-2">
        <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
        Orbital Status: Active
      </div>

      <h1 className="text-display-lg-mobile md:text-display-lg max-w-4xl mb-6">
        Next-Generation <span className="text-primary">Orbital Logistics</span> for the Frontier
      </h1>

      <p className="text-body-lg text-on-surface-variant max-w-2xl mb-10">
        Engineered for aerospace technology leaders. Deploy, track, and manage your assets in deep space with cosmic precision and unwavering clarity.
      </p>

      <div className="flex flex-col sm:flex-row gap-4">
        <button className="bg-primary-container text-on-primary-container px-8 py-4 rounded-default text-label-sm font-bold glow-primary glow-primary-hover transition-all">
          Deploy Payload
        </button>
        <button className="glass px-8 py-4 rounded-default text-label-sm font-bold text-on-surface hover:bg-white/5 transition-all">
          View Telemetry
        </button>
      </div>

      {/* Decorative HUD Element */}
      <div className="mt-20 w-full max-w-5xl glass rounded-xl p-4 md:p-8 relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 px-4 py-1 glass border-primary/20 text-label-sm text-primary">
          SYSTEM_VERSION: 1.0.4-NEBULA
        </div>
        <div className="aspect-video bg-surface-container-lowest rounded-lg border border-outline/10 flex items-center justify-center overflow-hidden">
          {/* Use a placeholder image or a generated image if needed, but for now a gradient */}
          <div className="w-full h-full bg-gradient-to-br from-surface-container-low to-surface-container-high relative opacity-50">
             <div className="absolute inset-0 grid grid-cols-12 grid-rows-6 opacity-20">
                {[...Array(72)].map((_, i) => (
                  <div key={i} className="border-[0.5px] border-outline-variant" />
                ))}
             </div>
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                <div className="w-48 h-48 border-[2px] border-primary/30 rounded-full flex items-center justify-center border-dashed animate-[spin_10s_linear_infinite]">
                  <div className="w-32 h-32 border-[2px] border-secondary/30 rounded-full animate-[spin_5s_linear_infinite_reverse]" />
                </div>
                <span className="text-label-sm mt-4 text-primary animate-pulse">SCANNING SECTOR 7G...</span>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
