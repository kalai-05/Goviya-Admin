import api from './api';

export interface MarketPrice {
  id: string;
  cropName: string;
  pricePerKg: number;
  prevPricePerKg: number;
  source: string;
  priceDate: string;
}

export const getTodayPrices = async (): Promise<MarketPrice[]> => {
  const response = await api.get('/prices');
  return response.data.data;
};

export const updatePrice = async (
  cropName: string, 
  price: number
) => {
  const response = await api.post('/prices/admin/update', 
    { [cropName]: price },
    { headers: { 'X-Admin-Key': 'goviya-admin-2025' } }
  );
  return response.data;
};

export const updateMultiplePrices = async (
  prices: Record<string, number>
) => {
  const response = await api.post('/prices/admin/update', 
    prices,
    { headers: { 'X-Admin-Key': 'goviya-admin-2025' } }
  );
  return response.data;
};
