
import React from 'react';
import { ChartAnalysis, TradeParameters } from '../types';

interface AnalysisResultProps {
  data: any; 
}

const TradeSetupView: React.FC<{ setup: TradeParameters; isBullish: boolean }> = ({ setup, isBullish }) => (
  <div className="mt-4 pt-4 border-t border-white/5 space-y-3">
    <div className="flex justify-between items-end">
      <div className="flex-1">
        <p className="text-[8px] text-slate-500 uppercase font-bold tracking-widest mb-1">Targets</p>
        <div className="flex flex-wrap gap-1.5">
          {setup.targets.map((t, i) => (
            <span key={i} className={`text-xs font-bold px-2 py-0.5 border rounded ${isBullish ? 'text-emerald-400 bg-emerald-500/5 border-emerald-500/10' : 'text-rose-400 bg-rose-500/5 border-rose-500/10'}`}>
              {t}
            </span>
          ))}
        </div>
      </div>
      <div className="text-right shrink-0">
        <p className="text-[8px] text-slate-500 uppercase font-bold tracking-widest">R:R</p>
        <span className="text-sm font-black text-sky-400">{setup.riskRewardRatio}</span>
      </div>
    </div>
    <div>
      <p className="text-[8px] text-slate-500 uppercase font-bold tracking-widest">Stop Loss</p>
      <span className="text-xs font-bold text-rose-500/80">{setup.stopLoss}</span>
    </div>
  </div>
);

const ScenarioCard: React.FC<{ scenario: any; label: string; primary: boolean }> = ({ scenario, label, primary }) => {
  const isBullish = (scenario.bias || '').toLowerCase().includes('bull');
  
  return (
    <div className={`p-6 border rounded-lg transition-all flex flex-col justify-between relative overflow-hidden ${primary ? 'bg-sky-500/[0.03] border-sky-500/30 shadow-xl' : 'bg-black/40 border-white/5 opacity-80'}`}>
      <div>
        <div className="flex justify-between items-center mb-4">
          <span className="text-[10px] font-black uppercase tracking-widest text-sky-400">{label}</span>
          <span className="text-xl font-black text-white">{scenario.probability}%</span>
        </div>

        <div className="flex items-center gap-2 mb-3">
           <i className={`fas ${isBullish ? 'fa-arrow-up text-emerald-500' : 'fa-arrow-down text-rose-500'} text-lg`}></i>
           <p className="text-sm font-black text-white uppercase tracking-tight">
             {scenario.bias}
           </p>
        </div>

        <p className="text-sm text-white font-bold mb-2 leading-snug">
          {scenario.path}
        </p>

        <p className="text-xs text-slate-400 leading-relaxed font-medium mb-4">
          {scenario.logic}
        </p>
      </div>
      
      <TradeSetupView setup={scenario.tradeSetup} isBullish={isBullish} />
    </div>
  );
};

const AnalysisResult: React.FC<AnalysisResultProps> = ({ data }) => {
  const getTrendColor = (trend: string) => {
    const t = trend.toLowerCase();
    if (t.includes('bull')) return 'text-emerald-400';
    if (t.includes('bear')) return 'text-rose-400';
    return 'text-sky-400';
  };

  const getPivots = (path: string) => {
    return path.match(/\d+(\.\d+)?,\d+(\.\d+)?/g) || [];
  };

  return (
    <div className="space-y-8 font-sans pb-24">
      <div className="p-6 rounded-lg glass-panel border-l-4 border-sky-500 bg-white/[0.01]">
        <h3 className="text-[10px] font-black mb-3 text-sky-400 uppercase tracking-widest">Market Summary</h3>
        <p className="text-slate-100 text-lg font-medium leading-snug">
          {data.summary}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-4 space-y-6">
          <div className="p-6 rounded-lg glass-panel border border-white/5">
            <h4 className="text-[10px] uppercase tracking-widest text-sky-400 font-bold mb-4">Structural Profile</h4>
            <div className="space-y-4">
               <div>
                <p className="text-[8px] text-slate-500 mb-1 uppercase font-bold">Current Trend</p>
                <span className={`text-2xl font-black ${getTrendColor(data.currentTrend)} uppercase tracking-tighter`}>
                  {data.currentTrend}
                </span>
               </div>
               <div>
                <p className="text-[8px] text-slate-500 mb-2 uppercase font-bold">Price Action Factors</p>
                <div className="flex flex-wrap gap-1.5">
                  {data.structuralConfirmations.map((ind: string, i: number) => (
                    <span key={i} className="text-[9px] bg-white/5 border border-white/10 px-2 py-1 rounded text-slate-300 font-bold uppercase">{ind}</span>
                  ))}
                </div>
               </div>
            </div>
          </div>

          <div className="p-6 rounded-lg border border-sky-500/20 bg-sky-500/5">
             <h4 className="text-[10px] uppercase tracking-widest text-sky-400 font-bold mb-4">Market Signal</h4>
             <div className="flex items-center gap-3">
                <p className={`text-2xl font-black uppercase ${data.signals.type === 'buy' ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {data.signals.type}
                </p>
             </div>
             <p className="text-xs text-slate-300 mt-2 font-medium opacity-80">"{data.signals.advice}"</p>
          </div>
        </div>

        <div className="lg:col-span-8 space-y-4">
           <h4 className="text-[10px] uppercase tracking-widest text-sky-400 font-bold px-1">Projections</h4>
           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <ScenarioCard scenario={data.scenarios.scenarioA} label="Scenario A" primary={true} />
              <ScenarioCard scenario={data.scenarios.scenarioB} label="Scenario B" primary={false} />
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-6 rounded-lg glass-panel border border-white/5">
          <h4 className="text-[10px] uppercase tracking-widest text-sky-400 font-bold mb-6">Levels of Interest</h4>
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-3">
              <p className="text-[8px] font-black text-rose-500 uppercase tracking-widest opacity-70">Supply / Resistance</p>
              <div className="space-y-2">
                {data.resistanceLevels.map((lvl: string, i: number) => (
                  <div key={i} className="text-lg font-bold text-slate-100 font-sans tracking-tight">{lvl}</div>
                ))}
              </div>
            </div>
            <div className="space-y-3">
              <p className="text-[8px] font-black text-emerald-500 uppercase tracking-widest opacity-70">Demand / Support</p>
              <div className="space-y-2">
                {data.supportLevels.map((lvl: string, i: number) => (
                  <div key={i} className="text-lg font-bold text-slate-100 font-sans tracking-tight">{lvl}</div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="p-6 rounded-lg glass-panel border border-white/5">
          <h4 className="text-[10px] uppercase tracking-widest text-sky-400 font-bold mb-6">Price Objectives</h4>
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <span className="block text-[8px] text-slate-500 uppercase font-bold">Short Term</span>
                <span className="text-xl font-black text-sky-400 font-sans tracking-tight">{data.priceTargets.shortTerm}</span>
              </div>
              <div className="space-y-1">
                <span className="block text-[8px] text-slate-500 uppercase font-bold">Extended Goal</span>
                <span className="text-xl font-black text-white font-sans tracking-tight">{data.priceTargets.longTerm}</span>
              </div>
            </div>
            <div className="pt-4 border-t border-white/5">
              <p className="text-[8px] text-slate-500 uppercase font-bold mb-1">Risk Assessment</p>
              <p className="text-xs text-slate-300 font-medium leading-relaxed">"{data.riskLevels}"</p>
            </div>
          </div>
        </div>
      </div>

      <div className="p-8 rounded-xl glass-panel border border-sky-500/20 shadow-2xl overflow-hidden bg-black/80 relative">
        <div className="absolute top-0 right-0 w-32 h-32 bg-sky-500/5 blur-3xl rounded-full -mr-10 -mt-10"></div>
        <div className="flex flex-col md:flex-row gap-8 items-center relative z-10">
          <div className="flex-1 space-y-4">
            <div className="flex items-center gap-3">
              <h4 className="text-[10px] uppercase tracking-widest text-sky-400 font-black">Structure Mapping</h4>
              <span className="px-2 py-0.5 bg-sky-500/20 text-sky-400 text-[8px] font-black uppercase rounded border border-sky-500/30">
                Confidence: {data.chartPattern.confidence}
              </span>
            </div>
            <h2 className="text-4xl font-black text-white uppercase tracking-tighter leading-none italic">{data.chartPattern.name}</h2>
            <p className="text-slate-300 text-sm leading-relaxed max-w-xl font-medium border-l-2 border-white/10 pl-4">{data.chartPattern.description}</p>
          </div>
          
          <div className="w-full md:w-96 h-64 border border-white/10 rounded-xl bg-[#05070a] relative flex items-center justify-center overflow-hidden shadow-inner">
            <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, #38bdf8 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
            <svg width="100%" height="100%" viewBox="0 -10 100 120" preserveAspectRatio="none" className="p-8">
               <path 
                 d={data.chartPattern.svgPath} 
                 className="stroke-[2.5] fill-none" 
                 stroke="#38bdf8"
                 strokeLinecap="round"
                 strokeLinejoin="round"
               />
               {getPivots(data.chartPattern.svgPath).map((coord, idx) => {
                 const [x, y] = coord.split(',');
                 return (
                   <g key={idx}>
                     <circle cx={x} cy={y} r="1.5" className="fill-sky-400" />
                   </g>
                 );
               })}
            </svg>
            <div className="absolute bottom-2 right-4 text-[7px] font-black text-slate-600 uppercase tracking-[0.3em]">AI Reconstruction Engine</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalysisResult;
