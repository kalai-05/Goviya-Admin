import React from "react";
import { useState, useMemo } from 'react';
import { 
  Search, Download, Filter, 
  Calendar, ArrowUpDown, ChevronRight 
} from 'lucide-react';

interface Order {
  id: string;
  buyerName: string;
  farmerName: string;
  cropName: string;
  quantityKg: number;
  totalPrice: number;
  status: 'PENDING' | 'CONFIRMED' | 'DONE' | 'CANCELLED';
  createdAt: string;
}

const MOCK_ORDERS: Order[] = [
  { id: 'ORD-7521', buyerName: 'Nimal Perera', farmerName: 'Saman Kumara', cropName: 'Tomato', quantityKg: 500, totalPrice: 42500, status: 'DONE', createdAt: '2026-03-20' },
  { id: 'ORD-7522', buyerName: 'Kamal Silva', farmerName: 'Sunil Bandara', cropName: 'Carrot', quantityKg: 200, totalPrice: 18000, status: 'CONFIRMED', createdAt: '2026-03-21' },
  { id: 'ORD-7523', buyerName: 'Sunethra D.', farmerName: 'Ajith R.', cropName: 'Chilli', quantityKg: 50, totalPrice: 14000, status: 'PENDING', createdAt: '2026-03-22' },
  { id: 'ORD-7524', buyerName: 'Malini R.', farmerName: 'Kanthi P.', cropName: 'Leeks', quantityKg: 300, totalPrice: 48000, status: 'DONE', createdAt: '2026-03-19' },
  { id: 'ORD-7525', buyerName: 'Rohan D.', farmerName: 'Gamage S.', cropName: 'Brinjal', quantityKg: 150, totalPrice: 12000, status: 'CANCELLED', createdAt: '2026-03-18' },
  { id: 'ORD-7526', buyerName: 'Priya T.', farmerName: 'Bandara K.', cropName: 'Potato', quantityKg: 1000, totalPrice: 110000, status: 'CONFIRMED', createdAt: '2026-03-22' },
];

const statusColors: Record<string, string> = {
  DONE: 'bg-green-100 text-green-700',
  CONFIRMED: 'bg-blue-100 text-blue-700',
  PENDING: 'bg-amber-100 text-amber-700',
  CANCELLED: 'bg-red-100 text-red-700',
};

export default function TransactionsPage() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');

  const filteredOrders = useMemo(() => {
    return MOCK_ORDERS.filter(o => {
      const matchesSearch = 
        o.buyerName.toLowerCase().includes(search.toLowerCase()) ||
        o.farmerName.toLowerCase().includes(search.toLowerCase()) ||
        o.cropName.toLowerCase().includes(search.toLowerCase()) ||
        o.id.toLowerCase().includes(search.toLowerCase());
      
      const matchesStatus = statusFilter === 'ALL' || o.status === statusFilter;
      
      return matchesSearch && matchesStatus;
    });
  }, [search, statusFilter]);

  const totalCommission = filteredOrders.reduce(
    (acc, o) => acc + (o.totalPrice * 0.025), 0
  );

  const exportCSV = () => {
    const headers = ['Order ID','Buyer','Farmer','Crop','Qty(kg)','Amount(LKR)','Commission(LKR)','Status','Date'];
    const rows = filteredOrders.map(o => [
      o.id, o.buyerName, o.farmerName, o.cropName,
      o.quantityKg, o.totalPrice, 
      (o.totalPrice * 0.025).toFixed(2),
      o.status, o.createdAt
    ]);
    const csv = [headers, ...rows].map(r => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `goviya-transactions-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      
      {/* Commission Overview */}
      <div className="bg-[#1a7a4a] rounded-2xl p-6 text-white flex items-center justify-between shadow-lg shadow-green-900/10">
        <div>
          <div className="text-green-100/80 text-sm font-medium uppercase tracking-wider">Total Platform Commission (2.5%)</div>
          <div className="text-3xl font-bold mt-1">LKR {totalCommission.toLocaleString(undefined, { minimumFractionDigits: 2 })}</div>
        </div>
        <button 
          onClick={exportCSV}
          className="flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 rounded-xl transition-colors text-sm font-medium border border-white/10">
          <Download size={18} />
          Export CSV
        </button>
      </div>

      {/* Filters Area */}
      <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex flex-wrap items-center gap-4">
        <div className="flex-1 min-w-[300px] flex items-center gap-2 bg-gray-50 px-4 py-2 rounded-xl border border-gray-200 focus-within:border-green-500 transition-colors">
          <Search size={18} className="text-gray-400" />
          <input 
            type="text" 
            placeholder="Search by ID, Buyer, Farmer or Crop..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-transparent outline-none text-sm w-full"
          />
        </div>

        <div className="flex items-center gap-2">
          <Filter size={18} className="text-gray-400" />
          <select 
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="bg-gray-50 border border-gray-200 rounded-xl px-4 py-2 text-sm outline-none focus:border-green-500"
          >
            <option value="ALL">All Status</option>
            <option value="PENDING">Pending</option>
            <option value="CONFIRMED">Confirmed</option>
            <option value="DONE">Done</option>
            <option value="CANCELLED">Cancelled</option>
          </select>
        </div>

        <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-xl px-4 py-2 text-sm text-gray-600">
          <Calendar size={18} className="text-gray-400" />
          Last 30 Days
        </div>
      </div>

      {/* Results Table */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50/50 border-b border-gray-100">
              <tr>
                {['Order ID', 'Buyer / Farmer', 'Product', 'Total Price', 'Commission', 'Status', 'Date'].map(h => (
                  <th key={h} className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filteredOrders.map(order => (
                <tr key={order.id} className="hover:bg-gray-50/50 transition-colors group">
                  <td className="px-6 py-4">
                    <span className="text-xs font-mono font-bold text-gray-400">#{order.id}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col">
                      <span className="text-sm font-semibold text-gray-900">{order.buyerName}</span>
                      <span className="text-xs text-gray-500">→ {order.farmerName}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col">
                      <span className="text-sm text-gray-900">{order.cropName}</span>
                      <span className="text-xs text-gray-400">{order.quantityKg}kg</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm font-bold text-gray-900">LKR {order.totalPrice.toLocaleString()}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm font-medium text-green-600">LKR {(order.totalPrice * 0.025).toLocaleString()}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase ${statusColors[order.status]}`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      {order.createdAt}
                      <ChevronRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity text-gray-300" />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filteredOrders.length === 0 && (
          <div className="p-12 text-center text-gray-400">
            No transactions found matching your filters.
          </div>
        )}
      </div>
    </div>
  );
}
