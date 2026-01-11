import React, { useState, useEffect } from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import RegistrationForm from './components/RegistrationForm';
import Schedule from './components/Schedule';
import PaymentMethods from './components/PaymentMethods';
import Concierge from './components/Concierge';
import Stats from './components/Stats';
import { FAMILY_NAME, REUNION_DATES, HOTEL_INFO, CONTACTS } from './constants';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [registeredUser, setRegisteredUser] = useState<any>(null);

  const handleScroll = () => {
    const sections = ['home', 'schedule', 'registration', 'payment', 'concierge'];
    const scrollPos = window.scrollY + 100;
    
    for (const section of sections) {
      const element = document.getElementById(section);
      if (element) {
        const { offsetTop, offsetHeight } = element;
        if (scrollPos >= offsetTop && scrollPos < offsetTop + offsetHeight) {
          setActiveSection(section);
          break;
        }
      }
    }
  };

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavigate = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleRegistrationSubmit = (data: any) => {
    setRegisteredUser(data);
    handleNavigate('payment');
  };

  return (
    <div className="min-h-screen bg-stone-50/50 selection:bg-teal-100 selection:text-teal-900">
      <Navigation onNavigate={handleNavigate} activeSection={activeSection} />
      
      <section id="home">
        <Hero />
      </section>

      <main className="max-w-7xl mx-auto px-6 py-24 space-y-32">
        {/* Intro Section */}
        <section className="flex flex-col items-center text-center max-w-4xl mx-auto">
          <span className="text-teal-600 font-black uppercase tracking-widest text-sm mb-4 block">Summerville • Charleston 2026</span>
          <h2 className="text-4xl md:text-6xl font-bold mb-8 leading-tight text-stone-800">
            Honoring Our Roots, Celebrating Our Future.
          </h2>
          <p className="text-xl text-stone-600 mb-12 leading-relaxed">
            We're bringing the Ellis-Jenkins family back to the South Carolina Lowcountry! Join us for a weekend of celebration, from our mixer in Doty Park to the grand cookout at Wannamaker. Registration includes your meals and a custom-designed family reunion T-shirt.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
            <div className="p-8 bg-white rounded-3xl border border-teal-100 shadow-sm flex flex-col items-center text-center group hover:border-teal-300 transition-colors">
              <div className="w-16 h-16 bg-teal-100 text-teal-600 rounded-2xl flex items-center justify-center mb-6 transition-colors group-hover:bg-teal-600 group-hover:text-white">
                <i className="fa-solid fa-bed text-3xl"></i>
              </div>
              <h4 className="font-bold text-stone-800 text-xl mb-2">{HOTEL_INFO.name}</h4>
              <p className="text-teal-600 font-bold mb-2">{HOTEL_INFO.price}</p>
              <p className="text-sm text-stone-500 mb-6">{HOTEL_INFO.address}</p>
              <a href={HOTEL_INFO.link} target="_blank" rel="noopener noreferrer" className="bg-teal-50 px-6 py-3 rounded-xl text-teal-700 font-bold hover:bg-teal-100 transition-colors flex items-center">
                Book Room <i className="fa-solid fa-arrow-up-right-from-square ml-2 text-xs"></i>
              </a>
            </div>

            <div className="bg-white p-8 rounded-3xl border border-teal-100 shadow-sm">
              <h4 className="font-bold text-stone-800 text-xl mb-6 flex items-center justify-center">
                <i className="fa-solid fa-address-book mr-3 text-teal-500"></i>
                Points of Contact
              </h4>
              <div className="space-y-4">
                 {CONTACTS.map(contact => (
                    <div key={contact.name} className="p-4 bg-teal-50/50 rounded-2xl border border-teal-100/50 flex flex-col items-center">
                       <span className="font-bold text-teal-900">{contact.name}</span>
                       <a href={`mailto:${contact.email}`} className="text-sm text-stone-500 hover:text-teal-600 truncate">{contact.email}</a>
                       <span className="text-sm font-mono text-teal-700 mt-1">{contact.phone}</span>
                    </div>
                 ))}
              </div>
            </div>
          </div>
        </section>

        {/* Text Feature Section */}
        <section className="relative py-24 px-12 bg-teal-900 rounded-[3rem] text-center overflow-hidden shadow-2xl">
          <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
            <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-white rounded-full blur-[150px]"></div>
          </div>
          <div className="relative z-10 max-w-3xl mx-auto">
            <h3 className="text-white font-black italic text-4xl md:text-5xl leading-tight mb-6 uppercase">
              "ROOTS IN THE GROUND WHERE MY FAM AT?"
            </h3>
            <div className="h-1 w-24 bg-teal-400 mx-auto rounded-full mb-8"></div>
            <p className="text-teal-100 text-lg font-medium leading-relaxed">
              Family is where our story begins. We invite you to join us in Charleston as we strengthen our bonds, share our history, and build a brighter future for the generations to come.
            </p>
          </div>
        </section>

        {/* Schedule Section */}
        <section id="schedule" className="scroll-mt-24">
          <div className="text-center mb-16">
            <span className="text-teal-600 font-bold uppercase tracking-[0.3em] text-xs">Itinerary</span>
            <h2 className="text-4xl font-black text-stone-800 mt-2">Reunion Weekend Events</h2>
            <div className="h-1 w-24 bg-teal-500 mx-auto mt-4 rounded-full"></div>
          </div>
          <div className="max-w-4xl mx-auto">
            <Schedule />
          </div>
        </section>

        {/* Registration Section */}
        <section id="registration" className="scroll-mt-24">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              {registeredUser ? (
                <div className="bg-teal-50 border border-teal-200 p-12 rounded-[2.5rem] text-center shadow-xl">
                  <div className="w-24 h-24 bg-teal-500 text-white rounded-full flex items-center justify-center mx-auto mb-6 text-4xl shadow-lg ring-8 ring-teal-100">
                    <i className="fa-solid fa-check"></i>
                  </div>
                  <h2 className="text-4xl font-black text-teal-950 mb-4">Registration Details Saved</h2>
                  <p className="text-lg text-teal-800 mb-8 max-w-md mx-auto">Great to have you, {registeredUser.firstName}! Your estimated fee is <strong>${registeredUser.totalCost}</strong>.</p>
                  <p className="text-teal-700/80 text-sm mb-10">Proceed to the payment section below to complete your RSVP via Zelle or Cash App.</p>
                  <button 
                    onClick={() => setRegisteredUser(null)}
                    className="text-teal-600 font-bold underline hover:text-teal-800"
                  >
                    Update Registration Info
                  </button>
                </div>
              ) : (
                <RegistrationForm onSubmit={handleRegistrationSubmit} />
              )}
            </div>
            <div className="space-y-8">
              <Stats />
              <div className="bg-stone-900 text-white p-10 rounded-[2.5rem] shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-40 h-40 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
                <h4 className="text-2xl font-black mb-8 border-b border-white/10 pb-4">Key Dates</h4>
                <div className="space-y-6">
                  <div className="flex flex-col">
                    <span className="text-teal-400 font-bold uppercase tracking-widest text-xs mb-1">Payment Deadline</span>
                    <span className="text-xl font-black">May 1, 2026</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-teal-400 font-bold uppercase tracking-widest text-xs mb-1">Hotel Discount Ends</span>
                    <span className="text-xl font-black">June 1, 2026</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-teal-400 font-bold uppercase tracking-widest text-xs mb-1">The Reunion Begins</span>
                    <span className="text-xl font-black">June 26, 2026</span>
                  </div>
                </div>
                <div className="mt-8 pt-8 border-t border-white/10">
                   <p className="text-stone-400 text-sm leading-relaxed italic">
                      "Registration covers Mixer & Cookout meals + Custom Family T-Shirt."
                   </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Payment Section */}
        <section id="payment" className="scroll-mt-24">
          <div className="text-center mb-16">
            <span className="text-teal-600 font-bold uppercase tracking-widest text-sm">Payment Methods</span>
            <h2 className="text-4xl font-black text-stone-800 mt-2">Submit Your Fees</h2>
            <div className="h-1 w-16 bg-teal-500 mx-auto mt-4 rounded-full"></div>
            <p className="text-stone-500 mt-6 max-w-xl mx-auto font-medium">
              We accept Zelle and Cash App. Please use the exact account information provided below.
            </p>
          </div>
          <PaymentMethods />
        </section>

        {/* AI Concierge Section */}
        <section id="concierge" className="scroll-mt-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="order-2 lg:order-1">
              <Concierge />
            </div>
            <div className="order-1 lg:order-2">
              <span className="text-teal-600 font-black uppercase tracking-widest text-sm mb-4 block">Southern Hospitality</span>
              <h2 className="text-4xl font-black text-stone-800 mb-6">Need Charleston Tips?</h2>
              <p className="text-lg text-stone-600 mb-8 leading-relaxed">
                Whether it's your first time in Charleston or you're coming back home, our AI Concierge is here to help with hotel tips, packing advice, and local park details.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-5 bg-white rounded-2xl border border-teal-100 flex items-center shadow-sm">
                   <div className="w-10 h-10 bg-teal-50 text-teal-600 rounded-lg flex items-center justify-center mr-4">
                      <i className="fa-solid fa-umbrella-beach"></i>
                   </div>
                   <span className="font-bold text-stone-700">Beach Info</span>
                </div>
                <div className="p-5 bg-white rounded-2xl border border-teal-100 flex items-center shadow-sm">
                   <div className="w-10 h-10 bg-teal-50 text-teal-600 rounded-lg flex items-center justify-center mr-4">
                      <i className="fa-solid fa-utensils"></i>
                   </div>
                   <span className="font-bold text-stone-700">Dining Tips</span>
                </div>
                <div className="p-5 bg-white rounded-2xl border border-teal-100 flex items-center shadow-sm">
                   <div className="w-10 h-10 bg-teal-50 text-teal-600 rounded-lg flex items-center justify-center mr-4">
                      <i className="fa-solid fa-briefcase"></i>
                   </div>
                   <span className="font-bold text-stone-700">Packing Lists</span>
                </div>
                <div className="p-5 bg-white rounded-2xl border border-teal-100 flex items-center shadow-sm">
                   <div className="w-10 h-10 bg-teal-50 text-teal-600 rounded-lg flex items-center justify-center mr-4">
                      <i className="fa-solid fa-sun"></i>
                   </div>
                   <span className="font-bold text-stone-700">Park Rules</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-teal-900 py-20 px-6 mt-32 text-white overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-teal-400 to-transparent opacity-30"></div>
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12 relative z-10">
          <div className="text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start space-x-3 mb-6">
              <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-teal-900 font-black text-xl shadow-lg transform rotate-3">EJ</div>
              <span className="font-black text-3xl tracking-tighter">{FAMILY_NAME}</span>
            </div>
            <p className="text-teal-200/60 font-medium italic">"Roots in the Ground Where My Fam At?"</p>
          </div>
          
          <div className="flex flex-col items-center md:items-end gap-6">
            <div className="flex space-x-6">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center hover:bg-teal-500 transition-all border border-white/10"><i className="fa-brands fa-facebook text-xl"></i></a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center hover:bg-teal-500 transition-all border border-white/10"><i className="fa-brands fa-instagram text-xl"></i></a>
              <a href="mailto:ellisjenkinsreunion@gmail.com" className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center hover:bg-teal-500 transition-all border border-white/10"><i className="fa-solid fa-envelope text-xl"></i></a>
            </div>
            <div className="text-teal-200/40 text-xs font-bold uppercase tracking-[0.2em]">
              &copy; 2026 Ellis-Jenkins Family Reunion
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;