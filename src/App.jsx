import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';

function App() {
  return (
    <div className="min-h-screen bg-surface selection:bg-primary/30 selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <Features />
        
        {/* Simple Footer / CTA */}
        <section className="py-24 px-6 text-center bg-surface-container-low border-t border-outline/5">
          <h2 className="text-headline-xl mb-8">Ready for Liftoff?</h2>
          <p className="text-body-lg text-on-surface-variant max-w-xl mx-auto mb-12">
            Join the elite circle of aerospace pioneers using Nebula Forge technology.
          </p>
          <button className="bg-primary-container text-on-primary-container px-10 py-4 rounded-default text-label-sm font-bold glow-primary glow-primary-hover transition-all">
            Secure Terminal Access
          </button>
          
          <footer className="mt-32 pt-8 border-t border-outline/5 flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-primary-container rounded-sm flex items-center justify-center">
                <span className="text-on-primary text-[10px] font-bold">L</span>
              </div>
              <span className="text-label-sm font-bold">LaunchPad</span>
            </div>
            <div className="text-label-sm text-on-surface-variant opacity-60">
              © 2026 Nebula Forge Aerospace. All telemetry encrypted.
            </div>
          </footer>
        </section>
      </main>
    </div>
  );
}

export default App;
