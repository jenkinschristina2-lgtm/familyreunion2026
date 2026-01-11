
import React from 'react';
import { FAMILY_NAME, REUNION_DATES, LOCATION, SLOGAN } from '../constants';

const Hero: React.FC = () => {
  return (
    <div className="relative h-[80vh] flex items-center justify-center overflow-hidden bg-teal-950">
      {/* Background Image of Charleston, SC - Map/Aerial View */}
      <img 
        src="https://images.unsplash.com/photo-1581922814484-0b48460b7010?auto=format&fit=crop&q=80&w=2000" 
        alt="Aerial Map View of Charleston, SC" 
        className="absolute inset-0 w-full h-full object-cover opacity-50 mix-blend-overlay scale-110"
      />
      
      {/* Gradient Overlay for Text Readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-teal-950 via-teal-950/40 to-teal-950/60"></div>
      
      {/* Decorative Blur Elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-30 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-teal-400 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-emerald-400 rounded-full blur-[120px]"></div>
      </div>
      
      <div className="relative z-10 text-center px-4 max-w-5xl">
        <h2 className="text-teal-300 font-bold tracking-[0.3em] uppercase mb-4 text-xs md:text-sm drop-shadow-lg">
          {SLOGAN}
        </h2>
        <h1 className="text-5xl md:text-8xl text-white font-black mb-8 leading-tight drop-shadow-2xl">
          {FAMILY_NAME}
        </h1>
        <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-12 text-white/95 text-lg md:text-xl font-medium">
          <div className="flex items-center bg-white/10 backdrop-blur-md px-6 py-3 rounded-2xl border border-white/20 shadow-xl">
            <i className="fa-solid fa-calendar-days mr-3 text-teal-400"></i>
            {REUNION_DATES}
          </div>
          <div className="flex items-center bg-white/10 backdrop-blur-md px-6 py-3 rounded-2xl border border-white/20 shadow-xl">
            <i className="fa-solid fa-location-dot mr-3 text-teal-400"></i>
            {LOCATION}
          </div>
        </div>
        <div className="mt-12 flex flex-col md:flex-row items-center justify-center gap-4">
          <button 
            onClick={() => document.getElementById('registration')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-teal-500 hover:bg-teal-400 text-white px-10 py-5 rounded-full font-black text-xl transition-all shadow-[0_20px_50px_rgba(20,184,166,0.3)] hover:scale-105 active:scale-95 flex items-center"
          >
            Register Here
          </button>
          <button 
            onClick={() => document.getElementById('schedule')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-white/10 hover:bg-white/20 text-white backdrop-blur-md px-10 py-5 rounded-full font-bold text-xl transition-all border border-white/30"
          >
            View Schedule
          </button>
        </div>
      </div>
    </div>
  );
};

export default Hero;
