import React from 'react';

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass h-16 flex items-center px-6 md:px-16 justify-between">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 bg-primary-container rounded-sm glow-primary flex items-center justify-center">
          <span className="text-on-primary font-bold">L</span>
        </div>
        <span className="text-headline-lg !text-[20px] tracking-tight">LaunchPad</span>
      </div>
      
      <div className="hidden md:flex items-center gap-8">
        <a href="#" className="text-label-sm text-on-surface-variant hover:text-primary transition-colors">Mission</a>
        <a href="#" className="text-label-sm text-on-surface-variant hover:text-primary transition-colors">Payloads</a>
        <a href="#" className="text-label-sm text-on-surface-variant hover:text-primary transition-colors">Telemetry</a>
        <a href="#" className="text-label-sm text-on-surface-variant hover:text-primary transition-colors">Terminal</a>
      </div>

      <button className="bg-primary-container text-on-primary-container px-6 py-2 rounded-default text-label-sm font-bold glow-primary glow-primary-hover transition-all">
        Launch Console
      </button>
    </nav>
  );
};

export default Navbar;
