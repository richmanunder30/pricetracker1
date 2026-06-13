/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import React, { useState } from 'react';
import { CryptoList } from './components/CryptoList';

export default function App() {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div className="min-h-screen bg-[#050505] text-[#e0e0e0] font-sans selection:bg-[#00ff88]/30 selection:text-white pb-12 flex flex-col">
      <header className="bg-[#0a0a0a] border-b border-[#222] sticky top-0 z-10 w-full">
        <div className="flex items-center justify-between h-16 px-8 flex-1 max-w-full">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-br from-[#00ff88] to-[#00bdff] rounded-lg flex items-center justify-center">
              <span className="text-[#050505] font-bold text-xs">CV</span>
            </div>
            <h1 className="text-lg font-semibold tracking-tight text-white">
              Crypto<span className="text-[#00ff88]">Vercel</span>
            </h1>
          </div>
          
          <div className="flex-1 max-w-md px-12 hidden md:block">
            <div className="relative">
              <input 
                type="text" 
                placeholder="Tìm kiếm đồng tiền (BTC, ETH, SOL...)" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#151515] border border-[#333] rounded-full py-2 pl-10 pr-4 text-sm outline-none focus:border-[#00ff88] transition-colors text-white placeholder-[#555]"
              />
              <svg className="w-4 h-4 absolute left-3 top-2.5 text-[#555]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
            </div>
          </div>

          <div className="flex items-center gap-6 text-xs font-medium uppercase tracking-widest text-[#888] hidden sm:flex">
            <span className="text-[#00ff88] cursor-pointer hover:text-white transition-colors">Markets</span>
            <span className="cursor-pointer hover:text-white transition-colors">Portfolio</span>
            <div className="w-8 h-8 rounded-full bg-[#222] border border-[#444]"></div>
          </div>
        </div>
      </header>

      <main className="flex-1 flex overflow-hidden w-full max-w-full px-4 sm:px-8 py-8">
        <section className="flex-1 overflow-hidden flex flex-col w-full">
          <header className="flex items-end justify-between mb-8">
            <div>
              <h2 className="text-3xl font-light text-white mb-1">
                Crypto Rankings
              </h2>
              <p className="text-sm text-[#666]">
                Real-time values from CoinMarketCap API
              </p>
            </div>
            
            <div className="hidden md:flex bg-[#111] rounded-lg p-1 border border-[#222]">
              <button className="px-4 py-1 text-xs rounded bg-[#222] text-white font-medium shadow-sm">All</button>
              <button className="px-4 py-1 text-xs text-[#666] hover:text-white transition-colors">Stablecoins</button>
              <button className="px-4 py-1 text-xs text-[#666] hover:text-white transition-colors">DeFi</button>
              <button className="px-4 py-1 text-xs text-[#666] hover:text-white transition-colors">NFTs</button>
            </div>
          </header>

          <CryptoList searchQuery={searchQuery} />
        </section>
      </main>
      
      <footer className="fixed bottom-0 w-full h-10 bg-[#00ff88] text-[#050505] px-6 hidden sm:flex items-center justify-between font-bold uppercase tracking-tighter text-[10px] z-20">
        <div className="flex gap-6">
          <span>● System Stable</span>
          <span>● CMC API Connected</span>
        </div>
        <div>Ver 1.0.4 • Deployment on Vercel</div>
      </footer>
    </div>
  );
}
