
import React from 'react';
import { SCHEDULE_DATA } from '../constants';

const Schedule: React.FC = () => {
  return (
    <div className="space-y-10">
      {SCHEDULE_DATA.map((event, index) => (
        <div key={event.id} className="relative flex items-start group">
          <div className="hidden md:block w-48 shrink-0 pt-1 text-right pr-8">
             <div className="text-teal-600 font-black text-sm uppercase tracking-tighter mb-1">
                {event.time.split(',')[1]}
             </div>
             <div className="text-stone-400 text-[10px] font-bold">
                {event.time.split(',')[0]}
             </div>
          </div>
          <div className="flex flex-col items-center mr-8">
            <div className={`w-6 h-6 rounded-full border-4 border-white shadow-md ring-2 transition-all group-hover:scale-125 ${
              event.category === 'meal' ? 'ring-emerald-400 bg-emerald-500' : 
              event.category === 'ceremony' ? 'ring-teal-400 bg-teal-500' : 
              'ring-teal-300 bg-teal-400'
            }`}></div>
            {index !== SCHEDULE_DATA.length - 1 && <div className="w-0.5 h-full bg-teal-100 grow mt-2 mb-2"></div>}
          </div>
          <div className="grow bg-white p-8 rounded-3xl shadow-lg border border-teal-50 group-hover:shadow-xl transition-all group-hover:-translate-y-1">
            <div className="md:hidden text-xs font-black text-teal-600 uppercase tracking-widest mb-2">
              {event.time}
            </div>
            <h3 className="text-2xl font-bold text-stone-800 mb-3">{event.title}</h3>
            <p className="text-stone-600 leading-relaxed mb-6 font-medium">{event.description}</p>
            <div className="flex items-center text-sm bg-teal-50/50 p-3 rounded-xl border border-teal-100/50">
              <i className="fa-solid fa-map-location-dot mr-3 text-teal-500"></i>
              <span className="text-teal-800 font-bold">{event.location}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Schedule;
