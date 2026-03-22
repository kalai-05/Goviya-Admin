import React, { useEffect, useState } from "react";
import { 
  Users, ShoppingBag, TrendingUp, 
  Leaf, ArrowUpRight, ArrowDownRight 
} from 'lucide-react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, 
  Tooltip, ResponsiveContainer, PieChart, Pie, Cell 
} from 'recharts';
import { getDashboardSummary, getRevenueChart } from "../services/dashboardService";

// Stat Card component
const StatCard = ({ title, value, change, icon: Icon, color, prefix = '', loading }: any) => (
  <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-all">
    <div className="flex items-start justify-between mb-4">
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${color} shadow-sm`}>
        <Icon size={22} className="text-white" />
      </div>
      {!loading && (
        <div className={`flex items-center gap-1 text-sm font-bold ${change >= 0 ? 'text-green-600' : 'text-red-500'}`}>
            {change >= 0 ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
            {Math.abs(change)}%
        </div>
      )}
    </div>
    {loading ? (
      <div className="h-8 w-24 bg-gray-100 rounded animate-pulse mb-1" />
    ) : (
      <div className="text-2xl font-bold text-gray-900 mb-1 truncate">
        {prefix}{value?.toLocaleString() || '0'}
      </div>
    )}
    <div className="text-sm font-medium text-gray-400 uppercase tracking-wider text-[11px]">{title}</div>
  </div>
);

export default function DashboardPage() {
  const [summary, setSummary] = useState<any>(null);
  const [chartData, setChartData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
        try {
            const [sum, chart] = await Promise.all([
                getDashboardSummary(),
                getRevenueChart(8),
            ]);
            setSummary(sum);
            setChartData(chart);
        } catch (error) {
            console.error("Dashboard data fetch failed", error);
        } finally {
            setLoading(false);
        }
    };
    fetchData();
  }, []);

  const userRoleData = summary ? [
    { name: 'Farmers', value: summary.farmers || 0, color: '#1a7a4a' },
    { name: 'Buyers', value: summary.buyers || 0, color: '#1a5fa8' },
    { name: 'Agri Shops', value: summary.shops || 0, color: '#7a4f00' },
  ] : [];

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      
      {/* Stat Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Users" value={summary?.totalUsers} change={12} icon={Users} color="bg-[#1a7a4a]" loading={loading} />
        <StatCard title="Active Listings" value={summary?.activeListings} change={8} icon={Leaf} color="bg-emerald-500" loading={loading} />
        <StatCard title="Total Orders" value={summary?.totalOrders} change={18} icon={ShoppingBag} color="bg-[#1a5fa8]" loading={loading} />
        <StatCard title="Total Revenue" value={summary?.totalRevenue} change={24} icon={TrendingUp} color="bg-[#7a4f00]" prefix="LKR " loading={loading} />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        <div className="xl:col-span-2 bg-white rounded-2xl p-6 border border-gray-100 shadow-sm overflow-hidden">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
            <div>
              <h3 className="font-bold text-gray-900 text-lg">Revenue (Last 8 days)</h3>
              <p className="text-xs text-gray-400 font-medium tracking-tight">Daily platform commissions tracked in real-time</p>
            </div>
            {summary && (
                <div className="sm:text-right">
                    <div className="text-2xl font-bold text-gray-900 leading-none">LKR {summary.totalRevenue?.toLocaleString()}</div>
                    <div className="text-[10px] text-green-600 font-bold mt-1 tracking-widest uppercase">Platform Volume</div>
                </div>
            )}
          </div>
          <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <defs>
                        <linearGradient id="revenueGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#1a7a4a" stopOpacity={0.2}/>
                        <stop offset="95%" stopColor="#1a7a4a" stopOpacity={0}/>
                        </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="day" tick={{ fontSize: 10, fill: '#94a3b8', fontWeight: 500 }} axisLine={false} tickLine={false} dy={10} />
                    <YAxis tick={{ fontSize: 10, fill: '#94a3b8', fontWeight: 500 }} axisLine={false} tickLine={false} tickFormatter={v => `${v/1000}k`} />
                    <Tooltip 
                        contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', fontSize: 11, fontWeight: 600 }}
                        formatter={(v: any) => [`LKR ${v.toLocaleString()}`, 'Revenue']}
                    />
                    <Area type="monotone" dataKey="revenue" stroke="#1a7a4a" strokeWidth={3} fillOpacity={1} fill="url(#revenueGrad)" />
                </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm flex flex-col">
          <h3 className="font-bold text-gray-900 text-lg mb-1">User Distribution</h3>
          <p className="text-xs text-gray-400 mb-6 font-medium uppercase tracking-widest">Global Platform Mix</p>
          <div className="flex-1 min-h-[180px]">
            <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                <Pie data={userRoleData} cx="50%" cy="50%" innerRadius="55%" outerRadius="80%" paddingAngle={6} dataKey="value" strokeWidth={0}>
                    {userRoleData.map((entry: any, index: number) => <Cell key={index} fill={entry.color} />)}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: 10, border: 'none', shadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', fontSize: 11 }} />
                </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-3 mt-4">
            {userRoleData.map((item: any) => (
              <div key={item.name} className="flex flex-col items-center p-3 bg-gray-50 rounded-xl">
                <div className="w-2.5 h-2.5 rounded-full mb-2" style={{ background: item.color }} />
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter">{item.name}</span>
                <span className="text-sm font-bold text-gray-900">{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

       {/* Transactions Section - Placeholder for real transactional fetch */}
       <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6 text-center">
            <p className="text-sm text-amber-700 font-medium italic">Connecting to live transaction stream...</p>
       </div>
    </div>
  );
}
