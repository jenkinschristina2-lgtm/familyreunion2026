
import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';

const data = [
  { name: 'Ellis Branch', value: 48 },
  { name: 'Jenkins Branch', value: 35 },
  { name: 'Local (SC)', value: 22 },
  { name: 'Extended', value: 15 },
];

const COLORS = ['#0d9488', '#059669', '#2dd4bf', '#a7f3d0'];

const Stats: React.FC = () => {
  return (
    <div className="bg-white p-10 rounded-[2.5rem] border border-teal-100 shadow-xl overflow-hidden">
      <h3 className="text-xl font-black mb-8 text-center text-stone-800 uppercase tracking-tighter">RSVP Momentum</h3>
      <div className="h-[280px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={70}
              outerRadius={100}
              paddingAngle={8}
              dataKey="value"
              stroke="none"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} className="hover:opacity-80 transition-opacity" />
              ))}
            </Pie>
            <Tooltip 
              contentStyle={{ borderRadius: '1rem', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
            />
            <Legend iconType="circle" verticalAlign="bottom" height={36}/>
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-10 grid grid-cols-2 gap-4">
        <div className="p-5 bg-teal-50/50 rounded-2xl border border-teal-100 flex flex-col items-center">
          <div className="text-3xl font-black text-teal-900 leading-none mb-1">120</div>
          <div className="text-[10px] text-teal-600 uppercase font-black tracking-widest">RSVPs</div>
        </div>
        <div className="p-5 bg-teal-50/50 rounded-2xl border border-teal-100 flex flex-col items-center">
          <div className="text-3xl font-black text-teal-900 leading-none mb-1">72</div>
          <div className="text-[10px] text-teal-600 uppercase font-black tracking-widest">T-Shirts</div>
        </div>
      </div>
    </div>
  );
};

export default Stats;
