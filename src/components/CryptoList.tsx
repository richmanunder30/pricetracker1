import { RefreshCwIcon } from "lucide-react";
import React, { useEffect, useState } from "react";
import { CryptoCurrency } from "../types";

interface CryptoListProps {
  searchQuery?: string;
}

export const CryptoList: React.FC<CryptoListProps> = ({ searchQuery = "" }) => {
  const [cryptos, setCryptos] = useState<CryptoCurrency[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchCryptos = async (isBackground = false) => {
    if (!isBackground) setLoading(true);
    if (!isBackground) setError(null);
    try {
      const response = await fetch("/api/crypto");
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      setCryptos(data);
    } catch (err: any) {
      console.error("Fetch error:", err);
      if (!isBackground || cryptos.length === 0) {
        setError(err.message || 'Failed to fetch cryptocurrencies. Please try again.');
      }
    } finally {
      if (!isBackground) setLoading(false);
    }
  };

  useEffect(() => {
    fetchCryptos();
    
    // Tự động cập nhật mỗi 5 giây
    const interval = setInterval(() => fetchCryptos(true), 5000);
    return () => clearInterval(interval);
  }, []);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: value < 1 ? 4 : 2,
      maximumFractionDigits: value < 1 ? 4 : 2
    }).format(value);
  };

  const formatPercentage = (value: number) => {
    return `${Math.abs(value).toFixed(2)}%`;
  };

  if (loading && cryptos.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-[#666]">
        <RefreshCwIcon className="w-8 h-8 animate-spin mb-4 text-[#00ff88]" />
        <p className="text-sm">Loading market data...</p>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col min-h-0 w-full relative">
      <div className="absolute -top-14 right-0 block">
        <button
          onClick={() => fetchCryptos(false)}
          className="p-1.5 bg-[#111] border border-[#222] rounded-md shadow-sm hover:border-[#444] transition-all flex items-center justify-center focus:outline-none"
          title="Refresh Data"
        >
          <RefreshCwIcon className={`w-4 h-4 text-[#666] hover:text-white transition-colors ${loading ? 'animate-spin text-[#00ff88]' : ''}`} />
        </button>
      </div>

      {error && (
        <div className="mb-6 p-4 bg-[#110000] text-[#ff4444] rounded-xl border border-[#330000]">
          <p className="text-sm font-medium">Error loading data</p>
          <p className="text-xs mt-1 text-[#aa4444]">{error}</p>
        </div>
      )}

      <div className="flex-1 bg-[#0a0a0a] rounded-2xl border border-[#1a1a1a] overflow-hidden flex flex-col shadow-inner">
        <div className="overflow-x-auto overflow-y-auto w-full">
          <table className="w-full text-left border-collapse min-w-[700px]">
            <thead className="sticky top-0 bg-[#0a0a0a] z-10 shadow-[0_1px_0_#1a1a1a]">
              <tr className="border-b border-[#1a1a1a]">
                <th className="py-4 px-6 text-[10px] font-bold text-[#444] uppercase tracking-widest w-16">#</th>
                <th className="py-4 px-6 text-[10px] font-bold text-[#444] uppercase tracking-widest">Asset</th>
                <th className="py-4 px-6 text-[10px] font-bold text-[#444] uppercase tracking-widest text-right">Price</th>
                <th className="py-4 px-6 text-[10px] font-bold text-[#444] uppercase tracking-widest text-right">24h Change</th>
                <th className="py-4 px-6 text-[10px] font-bold text-[#444] uppercase tracking-widest text-right">Market Cap</th>
                <th className="py-4 px-6 text-[10px] font-bold text-[#444] uppercase tracking-widest text-right">Volume (24h)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#151515]">
              {cryptos
                .filter(crypto => 
                  crypto.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                  crypto.symbol.toLowerCase().includes(searchQuery.toLowerCase())
                )
                .map((crypto, index) => {
                const quoteUsd = crypto.quote.USD;
                const isPositive = quoteUsd.percent_change_24h >= 0;

                return (
                  <tr key={crypto.id} className="hover:bg-[#111] transition-colors cursor-pointer group">
                    <td className="py-5 px-6">
                      <span className="text-[#444] font-mono text-sm">{index + 1}</span>
                    </td>
                    <td className="py-5 px-6">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-[#222] border border-[#333] flex items-center justify-center font-bold text-white shadow-inner">
                          {crypto.name.charAt(0)}
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-white leading-tight">{crypto.name}</p>
                          <p className="text-xs text-[#555] mt-0.5">{crypto.symbol}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-5 px-6 text-right">
                      <p className="text-sm font-medium text-[#e0e0e0]">
                        {formatCurrency(quoteUsd.price)}
                      </p>
                    </td>
                    <td className="py-5 px-6 text-right">
                      <div className={`inline-flex items-center gap-1 text-sm font-medium ${isPositive ? 'text-[#00ff88]' : 'text-[#ff4444]'}`}>
                        {formatPercentage(quoteUsd.percent_change_24h)}
                      </div>
                    </td>
                    <td className="py-5 px-6 text-right">
                      <p className="text-sm font-mono text-[#888]">
                        {formatCurrency(quoteUsd.market_cap)}
                      </p>
                    </td>
                    <td className="py-5 px-6 text-right">
                      <p className="text-sm font-mono text-[#888]">
                        {formatCurrency(quoteUsd.volume_24h)}
                      </p>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          
          {cryptos.filter(crypto => 
            crypto.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
            crypto.symbol.toLowerCase().includes(searchQuery.toLowerCase())
          ).length === 0 && !loading && !error && (
            <div className="py-12 text-center text-[#555] text-sm">
              Không tìm thấy đồng tiền nào phù hợp.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
