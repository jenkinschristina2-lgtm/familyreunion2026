
import React from 'react';

const PaymentMethods: React.FC = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
      <div className="bg-white p-10 rounded-3xl border border-teal-100 shadow-xl flex flex-col items-center text-center relative overflow-hidden group">
        <div className="absolute top-0 left-0 w-full h-2 bg-purple-600"></div>
        <div className="w-20 h-20 bg-purple-50 text-purple-600 rounded-full flex items-center justify-center mb-6 text-3xl shadow-sm transition-transform group-hover:scale-110">
          <i className="fa-solid fa-money-bill-transfer"></i>
        </div>
        <h3 className="text-2xl font-black mb-2 text-stone-800">Zelle</h3>
        <p className="text-stone-500 font-medium mb-6">Send payments directly from your bank app.</p>
        <div className="bg-stone-50 w-full p-4 rounded-2xl border border-stone-100 mb-6">
          <span className="block text-xs uppercase font-bold text-stone-400 mb-1">Account Email</span>
          <span className="text-lg font-bold text-stone-800 select-all">ellisjenkinsreunion@gmail.com</span>
        </div>
        <p className="text-stone-400 text-xs">Please include your primary registrant name in memo.</p>
      </div>

      <div className="bg-white p-10 rounded-3xl border border-teal-100 shadow-xl flex flex-col items-center text-center relative overflow-hidden group">
        <div className="absolute top-0 left-0 w-full h-2 bg-emerald-500"></div>
        <div className="w-20 h-20 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mb-6 text-3xl shadow-sm transition-transform group-hover:scale-110">
          <i className="fa-solid fa-dollar-sign"></i>
        </div>
        <h3 className="text-2xl font-black mb-2 text-stone-800">Cash App</h3>
        <p className="text-stone-500 font-medium mb-6">Quick and easy mobile payments.</p>
        <div className="bg-stone-50 w-full p-4 rounded-2xl border border-stone-100 mb-6">
          <span className="block text-xs uppercase font-bold text-stone-400 mb-1">Cashtag</span>
          <span className="text-2xl font-black text-emerald-600 select-all">$EllisJenkinsReunion</span>
        </div>
        <p className="text-stone-400 text-xs italic font-semibold">"ROOTS IN THE GROUND"</p>
      </div>
    </div>
  );
};

export default PaymentMethods;
