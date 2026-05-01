import { useState } from "react";

const ProfitCalculator = () => {
  const [students, setStudents] = useState(5);
  const [feePerStudent, setFeePerStudent] = useState(1500);
  const [dailyTravelCost, setDailyTravelCost] = useState(50);
  const [workingDays, setWorkingDays] = useState(24);

  const grossIncome = students * feePerStudent;
  const totalExpenses = dailyTravelCost * workingDays;
  const netProfit = grossIncome - totalExpenses;

  return (
    <div className="w-full max-w-4xl animate-fade-in-up">
      <div className="bg-[#111827] shadow-2xl border border-gray-800 rounded-2xl overflow-hidden">
        <div className="bg-[#1e293b] p-5 border-b border-gray-800 flex items-center gap-3">
          <div className="p-2 bg-green-500/10 rounded-lg text-green-400">
             <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">Net Profit Calculator</h2>
            <p className="text-gray-400 text-xs mt-0.5">Track your true home tuition earnings.</p>
          </div>
        </div>

        <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="space-y-5">
            <div>
              <label className="block text-gray-400 text-sm font-medium mb-1.5">Total Students</label>
              <input type="number" min="0" value={students} onChange={(e) => setStudents(Number(e.target.value))} className="w-full p-2.5 bg-[#0f172a] border border-gray-700 rounded-lg text-white focus:outline-none focus:border-green-500 transition-colors" />
            </div>
            <div>
              <label className="block text-gray-400 text-sm font-medium mb-1.5">Monthly Fee Per Student (₹)</label>
              <input type="number" min="0" value={feePerStudent} onChange={(e) => setFeePerStudent(Number(e.target.value))} className="w-full p-2.5 bg-[#0f172a] border border-gray-700 rounded-lg text-white focus:outline-none focus:border-green-500 transition-colors" />
            </div>
            <div>
              <label className="block text-gray-400 text-sm font-medium mb-1.5">Daily Travel Cost (Petrol/Transit)</label>
              <input type="number" min="0" value={dailyTravelCost} onChange={(e) => setDailyTravelCost(Number(e.target.value))} className="w-full p-2.5 bg-[#0f172a] border border-gray-700 rounded-lg text-white focus:outline-none focus:border-green-500 transition-colors" />
            </div>
            <div>
              <label className="block text-gray-400 text-sm font-medium mb-1.5">Days Traveled (This Month)</label>
              <input type="number" min="0" max="31" value={workingDays} onChange={(e) => setWorkingDays(Number(e.target.value))} className="w-full p-2.5 bg-[#0f172a] border border-gray-700 rounded-lg text-white focus:outline-none focus:border-green-500 transition-colors" />
            </div>
          </div>

          <div className="bg-gradient-to-br from-[#0f172a] to-green-900/20 p-6 rounded-xl border border-gray-800 flex flex-col justify-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-green-500/10 blur-[50px] rounded-full pointer-events-none"></div>
            <h3 className="text-sm uppercase tracking-wider font-bold text-gray-500 mb-6 border-b border-gray-800 pb-3">Financial Breakdown</h3>
            
            <div className="flex justify-between mb-4">
              <span className="text-gray-400">Gross Income:</span>
              <span className="text-white font-medium">₹{grossIncome.toLocaleString()}</span>
            </div>
            <div className="flex justify-between mb-4 text-red-400">
              <span>Travel Expenses:</span>
              <span>- ₹{totalExpenses.toLocaleString()}</span>
            </div>
            
            <div className="mt-6 pt-6 border-t border-gray-800 flex justify-between items-center relative z-10">
              <span className="text-lg font-bold text-gray-300">Net Profit:</span>
              <span className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-300">₹{netProfit.toLocaleString()}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfitCalculator;