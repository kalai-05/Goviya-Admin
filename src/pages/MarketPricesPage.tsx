import React from "react";
import { useState } from 'react';
import { Edit2, Save, X, RefreshCw, TrendingUp, TrendingDown } from 'lucide-react';
import toast from 'react-hot-toast';
import { updateMultiplePrices } from '../services/priceService';

const CROPS = [
  { name: 'Tomato', emoji: '🍅', base: 85 },
  { name: 'Cabbage', emoji: '🥦', base: 55 },
  { name: 'Carrot', emoji: '🥕', base: 90 },
  { name: 'Onion', emoji: '🧅', base: 130 },
  { name: 'Chilli', emoji: '🌶', base: 280 },
  { name: 'Garlic', emoji: '🧄', base: 420 },
  { name: 'Potato', emoji: '🥔', base: 110 },
  { name: 'Leeks', emoji: '🌿', base: 160 },
  { name: 'Beans', emoji: '🫘', base: 180 },
  { name: 'Beet', emoji: '🫛', base: 65 },
  { name: 'Pumpkin', emoji: '🎃', base: 45 },
  { name: 'Brinjal', emoji: '🍆', base: 80 },
  { name: 'Okra', emoji: '🌾', base: 120 },
  { name: 'Bitter Gourd', emoji: '🥒', base: 140 },
  { name: 'Ash Plantain', emoji: '🍌', base: 70 },
];

export default function MarketPricesPage() {
  const [prices, setPrices] = useState<Record<string, number>>(
    Object.fromEntries(CROPS.map(c => [c.name, c.base]))
  );
  const [editing, setEditing] = useState<string | null>(null);
  const [editValue, setEditValue] = useState('');
  const [saving, setSaving] = useState(false);
  const [changedCrops, setChangedCrops] = useState<Record<string, number>>({});

  const startEdit = (cropName: string) => {
    setEditing(cropName);
    setEditValue(prices[cropName].toString());
  };

  const saveEdit = (cropName: string) => {
    const newPrice = parseFloat(editValue);
    if (isNaN(newPrice) || newPrice <= 0) {
      toast.error('Enter a valid price');
      return;
    }
    setPrices(prev => ({ ...prev, [cropName]: newPrice }));
    setChangedCrops(prev => ({ ...prev, [cropName]: newPrice }));
    setEditing(null);
  };

  const publishAllChanges = async () => {
    if (Object.keys(changedCrops).length === 0) {
      toast.error('No changes to publish');
      return;
    }
    setSaving(true);
    try {
      await updateMultiplePrices(changedCrops);
      toast.success(
        `${Object.keys(changedCrops).length} prices updated!`
      );
      setChangedCrops({});
    } catch (error) {
      toast.error('Failed to update prices');
    } finally {
      setSaving(false);
    }
  };

  const getChange = (cropName: string, current: number) => {
    const crop = CROPS.find(c => c.name === cropName);
    if (!crop) return 0;
    return ((current - crop.base) / crop.base * 100);
  };

  return (
    <div className="space-y-6">

      {/* Header Actions */}
      <div className="flex items-center justify-between">
        <div className="bg-amber-50 border border-amber-200 
          rounded-xl px-4 py-2.5 text-sm text-amber-700">
          {Object.keys(changedCrops).length > 0
            ? `⚠️ ${Object.keys(changedCrops).length} unsaved changes`
            : '✅ All prices up to date'
          }
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => {
              setPrices(Object.fromEntries(CROPS.map(c => [c.name, c.base])));
              setChangedCrops({});
            }}
            className="flex items-center gap-2 px-4 py-2.5 
              rounded-xl border border-gray-200 text-sm 
              text-gray-600 hover:bg-gray-50 transition-colors">
            <RefreshCw size={15} />
            Reset changes
          </button>
          <button
            onClick={publishAllChanges}
            disabled={saving || 
              Object.keys(changedCrops).length === 0}
            className="flex items-center gap-2 px-5 py-2.5 
              bg-[#1a7a4a] text-white rounded-xl text-sm 
              font-medium hover:bg-green-800 transition-colors
              disabled:opacity-50 disabled:cursor-not-allowed">
            <Save size={15} />
            {saving ? 'Publishing...' : 'Publish All Changes'}
          </button>
        </div>
      </div>

      {/* Prices Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {CROPS.map(crop => {
          const currentPrice = prices[crop.name];
          const change = getChange(crop.name, currentPrice);
          const isEditing = editing === crop.name;
          const isChanged = changedCrops[crop.name] !== undefined;

          return (
            <div key={crop.name}
              className={`bg-white rounded-2xl p-5 border 
                transition-all shadow-sm
                ${isChanged 
                  ? 'border-amber-300 bg-amber-50/30' 
                  : 'border-gray-100'}`}>
              
              <div className="flex items-start 
                justify-between mb-3">
                <div className="flex items-center gap-2.5">
                  <span className="text-2xl">{crop.emoji}</span>
                  <div>
                    <div className="font-medium text-gray-900 
                      text-sm">{crop.name}</div>
                    <div className="text-xs text-gray-400">
                      per kg · Manning Market
                    </div>
                  </div>
                </div>
                {isChanged && (
                  <span className="text-xs bg-amber-100 
                    text-amber-600 px-2 py-0.5 rounded-full">
                    Edited
                  </span>
                )}
              </div>

              {isEditing ? (
                <div className="flex items-center gap-2 mt-2">
                  <div className="flex items-center gap-1 
                    flex-1 bg-gray-100 rounded-xl 
                    px-3 py-2.5">
                    <span className="text-xs text-gray-400">
                      LKR
                    </span>
                    <input
                      type="number"
                      value={editValue}
                      onChange={e => setEditValue(e.target.value)}
                      onKeyDown={e => {
                        if (e.key === 'Enter') 
                          saveEdit(crop.name);
                        if (e.key === 'Escape') 
                          setEditing(null);
                      }}
                      className="bg-transparent outline-none 
                        text-gray-900 text-sm font-medium w-full"
                      autoFocus
                    />
                  </div>
                  <button onClick={() => saveEdit(crop.name)}
                    className="p-2 bg-green-600 text-white 
                      rounded-xl hover:bg-green-700">
                    <Save size={14} />
                  </button>
                  <button onClick={() => setEditing(null)}
                    className="p-2 bg-gray-100 text-gray-600 
                      rounded-xl hover:bg-gray-200">
                    <X size={14} />
                  </button>
                </div>
              ) : (
                <div className="flex items-center 
                  justify-between mt-2">
                  <div>
                    <div className="text-xl font-bold 
                      text-gray-900">
                      LKR {currentPrice}
                    </div>
                    <div className={`flex items-center gap-1 
                      text-xs mt-0.5 font-medium
                      ${change >= 0 
                        ? 'text-green-600' 
                        : 'text-red-500'}`}>
                      {change >= 0 
                        ? <TrendingUp size={12} /> 
                        : <TrendingDown size={12} />}
                      {change >= 0 ? '+' : ''}
                      {change.toFixed(1)}% vs base
                    </div>
                  </div>
                  <button
                    onClick={() => startEdit(crop.name)}
                    className="p-2 text-gray-400 
                      hover:text-gray-700 hover:bg-gray-100 
                      rounded-xl transition-colors">
                    <Edit2 size={16} />
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
