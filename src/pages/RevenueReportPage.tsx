import React from "react";
import { 
  BarChart, Bar, XAxis, YAxis, 
  CartesianGrid, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, Legend 
} from 'recharts';
import { 
  Download, Filter, ArrowUpRight, 
  TrendingUp, Users, ShoppingBag 
} from 'lucide-react';

const revenueByMonth = [
  { month: 'Apr', commission: 45000, ads: 15000, subs: 8000 },
  { month: 'May', commission: 52000, ads: 18000, subs: 9500 },
  { month: 'Jun', commission: 48000, ads: 15000, subs: 11000 },
  { month: 'Jul', commission: 61000, ads: 20000, subs: 12500 },
  { month: 'Aug', commission: 58000, ads: 25000, subs: 14000 },
  { month: 'Sep', commission: 72000, ads: 22000, subs: 15500 },
  { month: 'Oct', commission: 85000, ads: 30000, subs: 18000 },
  { month: 'Nov', commission: 98000, ads: 35000, subs: 20000 },
];

const revenueByDistrict = [
  { district: 'Colombo', value: 145000 },
  { district: 'Kandy', value: 92000 },
  { district: 'Galle', value: 68000 },
  { district: 'Jaffna', value: 45000 },
  { district: 'Matara', value: 54000 },
  { district: 'Ampara', value: 71000 },
];

const revenueBreakdown = [
  { name: 'Commissions (2.5%)', value: 485000, color: '#1a7a4a' },
  { name: 'Shop Ads (LKR 5k)', value: 175000, color: '#1a5fa8' },
  { name: 'Farmer Subs (LKR 500)', value: 108000, color: '#7a4f00' },
];

const topPerformers = {
  farmers: [
    { name: 'Saman Kumara', deals: 142, revenue: 540000 },
    { name: 'Sunil Bandara', deals: 98, revenue: 380000 },
    { name: 'Kamal Perera', deals: 85, revenue: 310000 },
    { name: 'Ajith Rajapakse', deals: 76, revenue: 290000 },
    { name: 'Nimal Silva', deals: 64, revenue: 210000 },
  ],
  buyers: [
    { name: 'Cargills PLC', orders: 210, spend: 1850000 },
    { name: 'Keells Super', orders: 185, spend: 1620000 },
    { name: 'FreshMart', orders: 120, spend: 940000 },
    { name: 'Organic Roots', orders: 94, spend: 710000 },
    { name: 'Colombo Veggies', orders: 75, spend: 580000 },
  ]
};

export default function RevenueReportPage() {
  return (
    <div className="space-y-6">
      
      {/* Revenue Header Stats */}
      <div className="grid grid-cols-4 gap-5">
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <div className="flex items-center gap-3 text-[#1a7a4a] mb-3">
            <div className="p-2 bg-green-50 rounded-lg"><TrendingUp size={20} /></div>
            <span className="text-xs font-bold uppercase tracking-wider text-gray-500">Gross Vol</span>
          </div>
          <div className="text-2xl font-bold text-gray-900 leading-tight">LKR 19.4M</div>
          <div className="text-xs text-green-600 mt-1 flex items-center gap-0.5 font-medium"><ArrowUpRight size={14} /> +12% from last month</div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <div className="flex items-center gap-3 text-[#7a4f00] mb-3">
            <div className="p-2 bg-amber-50 rounded-lg"><ShoppingBag size={20} /></div>
            <span className="text-xs font-bold uppercase tracking-wider text-gray-500">Net Platform Profit</span>
          </div>
          <div className="text-2xl font-bold text-gray-900 leading-tight">LKR 768,000</div>
          <div className="text-xs text-green-600 mt-1 flex items-center gap-0.5 font-medium"><ArrowUpRight size={14} /> +18% from last month</div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <div className="flex items-center gap-3 text-[#1a5fa8] mb-3">
            <div className="p-2 bg-blue-50 rounded-lg"><Users size={20} /></div>
            <span className="text-xs font-bold uppercase tracking-wider text-gray-500">Active Subs</span>
          </div>
          <div className="text-2xl font-bold text-gray-900 leading-tight">412</div>
          <div className="text-xs text-blue-600 mt-1 flex items-center gap-0.5 font-medium">Premium accounts</div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex flex-col justify-center">
          <button className="w-full flex items-center justify-center gap-2 bg-gray-900 text-white py-3 rounded-xl hover:bg-gray-800 transition-colors text-sm font-semibold">
            <Download size={16} /> Export Full Report
          </button>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-3 gap-5">
        <div className="col-span-2 bg-white p-8 rounded-2xl border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-8">
             <h3 className="font-bold text-gray-900 text-lg">Monthly Revenue Trends</h3>
             <div className="flex gap-2">
               <span className="flex items-center gap-1.5 text-xs font-medium text-gray-400"><div className="w-2.5 h-2.5 rounded-full bg-[#1a7a4a]" /> Comm</span>
               <span className="flex items-center gap-1.5 text-xs font-medium text-gray-400"><div className="w-2.5 h-2.5 rounded-full bg-[#1a5fa8]" /> Ads</span>
               <span className="flex items-center gap-1.5 text-xs font-medium text-gray-400"><div className="w-2.5 h-2.5 rounded-full bg-[#7a4f00]" /> Subs</span>
             </div>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={revenueByMonth}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
              <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#9ca3af' }} dy={10} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#9ca3af' }} tickFormatter={v => `${v/1000}k`} />
              <Tooltip 
                cursor={{ fill: '#f8fafc' }}
                contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', fontSize: 12 }}
                formatter={(v: any) => [`LKR ${v.toLocaleString()}`, '']}
              />
              <Bar dataKey="commission" stackId="a" fill="#1a7a4a" radius={[0, 0, 0, 0]} barSize={24} />
              <Bar dataKey="ads" stackId="a" fill="#1a5fa8" radius={[0, 0, 0, 0]} />
              <Bar dataKey="subs" stackId="a" fill="#7a4f00" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm flex flex-col">
          <h3 className="font-bold text-gray-900 text-lg mb-1">Source Breakdown</h3>
          <p className="text-xs text-gray-400 mb-6">Annual distribution</p>
          <div className="flex-1 min-h-[220px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={revenueBreakdown}
                  innerRadius={65}
                  outerRadius={95}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {revenueBreakdown.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-3 mt-4">
            {revenueBreakdown.map(item => (
              <div key={item.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ background: item.color }} />
                  <span className="text-xs font-medium text-gray-600">{item.name}</span>
                </div>
                <span className="text-xs font-bold text-gray-900">LKR {(item.value/1000).toFixed(0)}k</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Top Performers Grid */}
      <div className="grid grid-cols-2 gap-5">
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm">
          <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
            <h3 className="font-bold text-gray-900">Top Farmers (by Revenue)</h3>
            <span className="text-[10px] font-bold tracking-widest text-[#1a7a4a] bg-green-50 px-2 py-1 rounded-full uppercase">Producer Leaderboard</span>
          </div>
          <div className="p-4 space-y-4">
            {topPerformers.farmers.map((f, i) => (
              <div key={f.name} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-xl transition-colors">
                <div className="flex items-center gap-4">
                  <span className="text-sm font-bold text-gray-300 w-4">#0{i+1}</span>
                  <div>
                    <div className="text-sm font-semibold text-gray-900 leading-none">{f.name}</div>
                    <div className="text-[10px] font-medium text-gray-400 mt-1 uppercase tracking-wider">{f.deals} Successful Deals</div>
                  </div>
                </div>
                <div className="text-sm font-bold text-[#1a7a4a]">LKR {f.revenue.toLocaleString()}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm">
           <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
            <h3 className="font-bold text-gray-900">Top Buyers (by Spend)</h3>
            <span className="text-[10px] font-bold tracking-widest text-[#1a5fa8] bg-blue-50 px-2 py-1 rounded-full uppercase">Wholesale Reach</span>
          </div>
          <div className="p-4 space-y-4">
            {topPerformers.buyers.map((b, i) => (
              <div key={b.name} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-xl transition-colors">
                <div className="flex items-center gap-4">
                  <span className="text-sm font-bold text-gray-300 w-4">#0{i+1}</span>
                  <div>
                    <div className="text-sm font-semibold text-gray-900 leading-none">{b.name}</div>
                    <div className="text-[10px] font-medium text-gray-400 mt-1 uppercase tracking-wider">{b.orders} Consolidated Orders</div>
                  </div>
                </div>
                <div className="text-sm font-bold text-[#1a5fa8]">LKR {b.spend.toLocaleString()}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
