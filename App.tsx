
import React, { useState, useRef, useEffect, useMemo } from 'react';
import { AnalysisStatus, ChartAnalysis } from './types';
import { analyzeChartImage } from './services/geminiService';
import AnalysisResult from './components/AnalysisResult';

const LOADING_MESSAGES = [
  "Scanning for Fair Value Gaps...",
  "Identifying Liquidity Pools...",
  "Locating Order Blocks...",
  "Mapping PD Arrays...",
  "Analyzing Displacement...",
  "Filtering Market Noise...",
  "Tracing Institutional Footprints...",
  "Calculating External Liquidity...",
  "Searching for Market Structure Shift...",
  "Identifying Premium/Discount Zones...",
  "Refining Optimal Trade Entry...",
  "Detecting Breaker Blocks...",
  "Scanning for Judas Swings...",
  "Mapping Balanced Price Ranges...",
  "Identifying Rejection Blocks...",
  "Locating Mitigation Blocks...",
  "Synchronizing Interbank Price Delivery...",
  "Measuring Central Bank Dealers Range...",
  "Analyzing London Open Protracting...",
  "Detecting NY Session Midnight Open...",
  "Evaluating Asia Session Consolidation...",
  "Profiling Seasonal Tendencies...",
  "Assessing Relative Equal Highs...",
  "Identifying Sell-Side Liquidity...",
  "Identifying Buy-Side Liquidity...",
  "Mapping Propelled Mitigation...",
  "Detecting SMT Divergences...",
  "Calculating Power of Three (PO3)...",
  "Analyzing Swing Projections...",
  "Identifying Volume Imbalances...",
  "Scanning for Gap Fills...",
  "Evaluating Long Term Structure...",
  "Detecting Run on Liquidity...",
  "Analyzing Re-accumulation Zones...",
  "Analyzing Re-distribution Zones...",
  "Mapping High Probability Setups...",
  "Detecting Propulsion Blocks...",
  "Scanning for Hidden Gaps...",
  "Analyzing Market Efficiency...",
  "Finalizing Price Action Model..."
];

const App: React.FC = () => {
  const [image, setImage] = useState<string | null>(null);
  const [stagedFile, setStagedFile] = useState<File | null>(null);
  const [status, setStatus] = useState<AnalysisStatus>(AnalysisStatus.IDLE);
  const [analysis, setAnalysis] = useState<ChartAnalysis | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [loadingMsgIndex, setLoadingMsgIndex] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    let interval: any;
    if (status === AnalysisStatus.LOADING) {
      interval = setInterval(() => {
        setLoadingMsgIndex((prev) => (prev + 1) % LOADING_MESSAGES.length);
      }, 4000); 
    }
    return () => clearInterval(interval);
  }, [status]);

  // Generate 70 unique flight paths for the bees
  const bees = useMemo(() => {
    return Array.from({ length: 70 }).map((_, i) => {
      const angle = (i * 360) / 70; // Even distribution across 360 degrees
      const dist = 60 + Math.random() * 80; // Varied flight distance
      const tx = Math.cos((angle * Math.PI) / 180) * dist;
      const ty = Math.sin((angle * Math.PI) / 180) * dist;
      const dur = 2 + Math.random() * 2; // Duration between 2-4s
      const del = Math.random() * 3; // Start delay to stagger
      
      return {
        style: {
          '--tx': `${tx}px`,
          '--ty': `${ty}px`,
          '--dur': `${dur}s`,
          '--del': `${del}s`,
        } as React.CSSProperties
      };
    });
  }, []);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setStagedFile(file);
      initiateAnalysis(file);
    }
  };

  const initiateAnalysis = (file: File) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64 = reader.result as string;
      setImage(base64);
      performAnalysis(base64, file.type);
    };
    reader.readAsDataURL(file);
  };

  const onDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const onDragLeave = () => setIsDragging(false);

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      setStagedFile(file);
      initiateAnalysis(file);
    }
  };

  const performAnalysis = async (base64: string, mimeType: string) => {
    setStatus(AnalysisStatus.LOADING);
    setError(null);
    try {
      const result = await analyzeChartImage(base64, mimeType);
      setAnalysis(result);
      setStatus(AnalysisStatus.SUCCESS);
    } catch (err: any) {
      setError(err.message || 'Could not analyze this chart.');
      setStatus(AnalysisStatus.ERROR);
    }
  };

  const reset = () => {
    setImage(null);
    setStagedFile(null);
    setAnalysis(null);
    setStatus(AnalysisStatus.IDLE);
    setError(null);
    setLoadingMsgIndex(0);
  };

  return (
    <div className="min-h-screen pb-40 px-6 md:px-0 bg-[#020408] selection:bg-sky-500/30 overflow-x-hidden">
      <nav className="max-w-4xl mx-auto py-10 flex justify-between items-center">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 border-2 border-[#d4af37] flex items-center justify-center font-black text-lg shadow-[0_0_15px_rgba(212,175,55,0.4)] bg-black text-white">
            BW
          </div>
          <div>
            <h1 className="text-xl font-black tracking-tighter fluid-gradient">BeeWater.Ai</h1>
            <p className="text-[8px] text-slate-500 font-black tracking-[0.4em] uppercase">Royal Market Intelligence</p>
          </div>
        </div>
        
        {(image || stagedFile) && (
          <button 
            onClick={reset}
            className="text-sky-400 hover:text-white transition-all text-[10px] font-black tracking-widest uppercase border-b border-sky-500/20 pb-1"
          >
            New Chart
          </button>
        )}
      </nav>

      <main className="max-w-4xl mx-auto">
        {status === AnalysisStatus.IDLE && (
          <div className="flex flex-col items-center justify-center min-h-[50vh] text-center space-y-10">
            <div className="space-y-4 max-w-2xl">
              <h2 className="text-3xl md:text-4xl font-black text-white leading-none tracking-tighter uppercase">
                <span className="animate-multi-glow">Analyze chart.</span>
              </h2>
              <p className="text-slate-500 text-lg font-medium max-w-lg mx-auto">
                Professional Price Action analysis. Upload your chart and get instant structural insights.
              </p>
            </div>

            <div className="w-full max-w-xl">
              <div 
                onDragOver={onDragOver}
                onDragLeave={onDragLeave}
                onDrop={onDrop}
                onClick={() => fileInputRef.current?.click()}
                className={`relative group w-full h-80 rounded-xl border-2 transition-all flex flex-col items-center justify-center bg-white/[0.01] cursor-pointer ${isDragging ? 'border-sky-500 bg-sky-500/5 scale-[1.01]' : 'border-white/10 border-dashed hover:border-sky-500/50 hover:bg-white/[0.02]'}`}
              >
                <div className="flex flex-col items-center px-6">
                  <div className="w-16 h-16 border border-sky-500/40 flex items-center justify-center mb-6 bg-black/40">
                    <i className={`fas ${isDragging ? 'fa-tint' : 'fa-plus'} text-xl text-sky-400`}></i>
                  </div>
                  <p className="text-white font-black text-xl tracking-tight uppercase">Upload Chart</p>
                  <p className="text-slate-600 text-[10px] font-bold tracking-widest uppercase mt-2">Drop or click</p>
                </div>
                <input type="file" hidden ref={fileInputRef} accept="image/*" onChange={handleFileUpload} />
              </div>
            </div>
          </div>
        )}

        {status === AnalysisStatus.LOADING && (
          <div className="flex flex-col items-center justify-center min-h-[50vh] space-y-20">
            <div className="relative w-44 h-44 flex items-center justify-center">
              {/* External Rotating Rings */}
              <div className="absolute inset-0 border border-sky-500/10 rounded-full scale-[1.5] animate-pulse"></div>
              <div className="absolute inset-2 border-t-2 border-sky-500/20 rounded-full animate-spin"></div>
              <div className="absolute inset-6 border-b-2 border-[#d4af37]/20 rounded-full animate-spin-reverse opacity-40"></div>
              
              <div className="relative z-10">
                <div className="beehive-container">
                   <div className="beehive">
                     <div className="beehive-entrance"></div>
                   </div>
                   {/* 70 Multidirectional Bees Swarm */}
                   <div className="bee-swarm">
                     {bees.map((bee, i) => (
                       <div key={i} className="bee" style={bee.style}></div>
                     ))}
                   </div>
                </div>
              </div>
            </div>

            <div className="text-center w-full max-w-md">
               <h3 className="text-[10px] font-black text-white/40 tracking-[0.6em] uppercase mb-10">
                 Gathering Market Intelligence
               </h3>
               <div className="relative h-10 overflow-hidden">
                 {LOADING_MESSAGES.map((msg, idx) => (
                    <p 
                      key={idx} 
                      className={`absolute inset-0 transition-all duration-[2500ms] ease-[cubic-bezier(0.23,1,0.32,1)] text-sky-400 text-[10px] tracking-[0.25em] uppercase font-black ${
                        idx === loadingMsgIndex 
                        ? 'translate-y-0 opacity-100 blur-none scale-100' 
                        : idx < loadingMsgIndex 
                          ? '-translate-y-8 opacity-0 blur-lg scale-90'
                          : 'translate-y-8 opacity-0 blur-lg scale-110'
                      }`}
                    >
                      {msg}
                    </p>
                 ))}
               </div>
               <div className="mt-10 w-20 h-[1px] bg-gradient-to-r from-transparent via-sky-500/30 to-transparent mx-auto"></div>
            </div>
          </div>
        )}

        {(status === AnalysisStatus.SUCCESS || status === AnalysisStatus.ERROR) && image && (
          <div className="space-y-10 animate-in fade-in duration-700">
            <div className="relative rounded-lg overflow-hidden border border-white/5 bg-black group">
              <div className="absolute top-4 left-4 z-20">
                <span className="text-sky-400 border border-sky-500/30 bg-black/80 px-3 py-1 text-[8px] font-black uppercase tracking-widest rounded">
                   Price Action Map
                </span>
              </div>
              <div className="scanner-line"></div>
              <img src={image} alt="Chart" className="w-full object-contain max-h-[400px] opacity-70" />
            </div>

            {status === AnalysisStatus.ERROR && (
              <div className="p-10 border border-rose-500/20 rounded-lg text-center space-y-4 bg-rose-500/5">
                <p className="font-black text-rose-500 uppercase tracking-widest">Analysis Failed</p>
                <p className="text-sm text-slate-400">{error}</p>
                <button onClick={() => performAnalysis(image, stagedFile?.type || 'image/png')} className="px-6 py-2 border border-rose-500/40 text-rose-500 text-[10px] font-black uppercase hover:bg-rose-500 hover:text-white transition-all">
                  Retry
                </button>
              </div>
            )}

            {status === AnalysisStatus.SUCCESS && analysis && <AnalysisResult data={analysis} />}
          </div>
        )}
      </main>

      <footer className="fixed bottom-0 left-0 right-0 p-4 bg-black/95 backdrop-blur-xl border-t border-white/5 z-50">
        <div className="max-w-4xl mx-auto flex justify-between items-center text-[8px] text-slate-600 uppercase font-black tracking-widest">
          <span>BeeWater.Ai // Price Action Engine</span>
          <span className="opacity-40">Risk Warning: Past performance is not indicative of future results.</span>
        </div>
      </footer>
    </div>
  );
};

export default App;
