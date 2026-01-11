
import React, { useState } from 'react';
import { FAMILY_BRANCHES, PRICING } from '../constants';

interface RegistrationFormProps {
  onSubmit: (data: any) => void;
}

const RegistrationForm: React.FC<RegistrationFormProps> = ({ onSubmit }) => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    branch: FAMILY_BRANCHES[0],
    olderCount: 1, // Ages 6 and older
    youngerCount: 0, // Ages 5 and younger
    swagBags: 0,
    dietary: '',
    tshirtSizes: ''
  });

  const totalCost = (formData.olderCount * PRICING.adult) + 
                    (formData.youngerCount * PRICING.child) + 
                    (formData.swagBags * PRICING.swagBag);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({ ...formData, totalCost, id: Math.random().toString(36).substr(2, 9) });
  };

  return (
    <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 border border-teal-100 overflow-hidden relative">
      <div className="absolute top-0 right-0 w-32 h-32 bg-teal-50 rounded-bl-full -z-0 opacity-50"></div>
      
      <div className="relative z-10">
        <h2 className="text-3xl font-bold mb-2 text-teal-900">Registration</h2>
        <p className="text-stone-500 mb-8">Join the Ellis-Jenkins legacy in Charleston!</p>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-stone-700 mb-2">First Name</label>
              <input 
                required
                type="text" 
                className="w-full px-4 py-3 rounded-xl bg-stone-50 border border-stone-200 focus:outline-none focus:ring-2 focus:ring-teal-500 transition-all"
                value={formData.firstName}
                onChange={(e) => setFormData({...formData, firstName: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-stone-700 mb-2">Last Name</label>
              <input 
                required
                type="text" 
                className="w-full px-4 py-3 rounded-xl bg-stone-50 border border-stone-200 focus:outline-none focus:ring-2 focus:ring-teal-500 transition-all"
                value={formData.lastName}
                onChange={(e) => setFormData({...formData, lastName: e.target.value})}
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-stone-700 mb-2">Email Address</label>
            <input 
              required
              type="email" 
              className="w-full px-4 py-3 rounded-xl bg-stone-50 border border-stone-200 focus:outline-none focus:ring-2 focus:ring-teal-500 transition-all"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-stone-700 mb-2">Family Branch</label>
            <select 
              className="w-full px-4 py-3 rounded-xl bg-stone-50 border border-stone-200 focus:outline-none focus:ring-2 focus:ring-teal-500 transition-all"
              value={formData.branch}
              onChange={(e) => setFormData({...formData, branch: e.target.value})}
            >
              {FAMILY_BRANCHES.map(branch => <option key={branch} value={branch}>{branch}</option>)}
            </select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-semibold text-stone-700 mb-2">Ages 6+ ($60)</label>
              <input 
                type="number" min="0" 
                className="w-full px-4 py-3 rounded-xl bg-stone-50 border border-stone-200 focus:outline-none focus:ring-2 focus:ring-teal-500 transition-all"
                value={formData.olderCount}
                onChange={(e) => setFormData({...formData, olderCount: parseInt(e.target.value) || 0})}
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-stone-700 mb-2">Ages 5- (Free)</label>
              <input 
                type="number" min="0" 
                className="w-full px-4 py-3 rounded-xl bg-stone-50 border border-stone-200 focus:outline-none focus:ring-2 focus:ring-teal-500 transition-all"
                value={formData.youngerCount}
                onChange={(e) => setFormData({...formData, youngerCount: parseInt(e.target.value) || 0})}
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-stone-700 mb-2">Swag Bags ($20)</label>
              <input 
                type="number" min="0" 
                className="w-full px-4 py-3 rounded-xl bg-stone-50 border border-stone-200 focus:outline-none focus:ring-2 focus:ring-teal-500 transition-all"
                value={formData.swagBags}
                onChange={(e) => setFormData({...formData, swagBags: parseInt(e.target.value) || 0})}
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-stone-700 mb-2">T-Shirt Sizes</label>
            <input 
              placeholder="e.g. 2 Adult M, 1 Child S"
              className="w-full px-4 py-3 rounded-xl bg-stone-50 border border-stone-200 focus:outline-none focus:ring-2 focus:ring-teal-500 transition-all"
              value={formData.tshirtSizes}
              onChange={(e) => setFormData({...formData, tshirtSizes: e.target.value})}
            />
            <p className="text-[10px] text-stone-400 mt-1 uppercase tracking-wider font-bold">Includes 1 shirt per registered member</p>
          </div>

          <div className="p-6 bg-teal-50 rounded-2xl border border-teal-100 flex justify-between items-center shadow-inner">
            <div>
              <p className="text-teal-800 font-bold text-xl">Total Registration Fee</p>
              <p className="text-teal-600 text-xs font-semibold uppercase tracking-tighter">Due by May 1st, 2026</p>
            </div>
            <span className="text-4xl font-bold text-teal-900">${totalCost}</span>
          </div>

          <button 
            type="submit"
            disabled={totalCost === 0 && formData.youngerCount === 0}
            className="w-full bg-teal-600 hover:bg-teal-700 disabled:bg-stone-300 text-white font-bold py-5 rounded-xl shadow-lg transition-all transform hover:-translate-y-1 text-lg"
          >
            Review & Go to Payment
          </button>
        </form>
      </div>
    </div>
  );
};

export default RegistrationForm;
