/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { MobileShell } from './components/MobileShell';
import { 
  Search, 
  Smartphone, 
  ShieldCheck, 
  CaseUpper as CaseLower, 
  History,
  Info,
  ChevronRight,
  Sparkles,
  ArrowLeft,
  Camera,
  X,
  Loader2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { MODELS, GROUPS, PhoneModel } from './data/compatibility';
import { identifyPhoneModel } from './services/geminiService';

export default function App() {
  const [searchQuery, setSearchQuery] = React.useState('');
  const [selectedModel, setSelectedModel] = React.useState<PhoneModel | null>(null);
  const [history, setHistory] = React.useState<string[]>([]);
  const [isCameraOpen, setIsCameraOpen] = React.useState(false);
  const [isIdentifying, setIsIdentifying] = React.useState(false);
  const videoRef = React.useRef<HTMLVideoElement>(null);
  const canvasRef = React.useRef<HTMLCanvasElement>(null);

  const startCamera = async () => {
    setIsCameraOpen(true);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: 'environment' } 
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err) {
      console.error("Camera access denied", err);
      setIsCameraOpen(false);
      alert("Camera access denied. Please check permissions.");
    }
  };

  const captureAndIdentify = async () => {
    if (!videoRef.current || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const video = videoRef.current;
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.drawImage(video, 0, 0);
    const base64Image = canvas.toDataURL('image/jpeg').split(',')[1];

    setIsIdentifying(true);
    const modelName = await identifyPhoneModel(base64Image);
    setIsIdentifying(false);

    if (modelName) {
      const matched = MODELS.find(m => 
        m.name.toLowerCase().includes(modelName.toLowerCase()) ||
        modelName.toLowerCase().includes(m.name.toLowerCase())
      );
      if (matched) {
        handleSelect(matched);
        setIsCameraOpen(false);
        const stream = video.srcObject as MediaStream;
        stream.getTracks().forEach(track => track.stop());
      } else {
        alert(`Identified as ${modelName}, but it's not in our database yet.`);
      }
    } else {
      alert("Could not identify the phone. Please try searching manually.");
    }
  };

  const closeCamera = () => {
    setIsCameraOpen(false);
    if (videoRef.current?.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());
    }
  };

  const filteredModels = React.useMemo(() => {
    if (!searchQuery) return [];
    return MODELS.filter(m => 
      m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.brand.toLowerCase().includes(searchQuery.toLowerCase())
    ).slice(0, 5);
  }, [searchQuery]);

  const handleSelect = (model: PhoneModel) => {
    setSelectedModel(model);
    setSearchQuery('');
    setHistory(prev => Array.from(new Set([model.name, ...prev])).slice(0, 5));
  };

  const getCompatible = (groupId: string) => {
    return GROUPS.find(g => g.id === groupId)?.compatibleModels || [];
  };

  return (
    <MobileShell>
      <div className="space-y-6 pt-4 h-full flex flex-col">
        {/* Top Header */}
        <header className="flex items-center gap-3" id="app-header">
          {selectedModel && (
            <button 
              onClick={() => setSelectedModel(null)}
              className="p-2 -ml-2 hover:bg-zinc-800 rounded-full transition-colors"
            >
              <ArrowLeft size={20} />
            </button>
          )}
          <div>
            <h1 className="text-xl font-black italic tracking-tighter text-green-500">MT ADDA</h1>
            <p className="text-[10px] text-zinc-500 font-mono tracking-widest uppercase">Fitment Guide</p>
          </div>
          <button 
            onClick={() => alert("To use as an App: Open this link in Chrome on your Android phone, tap the 3 dots (⋮) and select 'Install App' or 'Add to Home Screen'.")}
            className="ml-auto flex items-center gap-1.5 px-3 py-1.5 bg-green-500/10 border border-green-500/20 rounded-full text-[10px] font-bold text-green-500"
          >
            INSTALL APK
          </button>
        </header>

        <AnimatePresence mode="wait">
          {!selectedModel ? (
            <motion.div 
              key="search-view"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="space-y-6 flex-1"
            >
              {/* Search Section */}
              <div className="space-y-3">
                <div className="flex justify-between items-end">
                  <p className="text-sm font-medium text-zinc-400">Search or identify your phone</p>
                  <button 
                    onClick={startCamera}
                    className="flex items-center gap-1.5 text-green-500 hover:text-green-400 transition-colors bg-green-500/10 px-3 py-1 rounded-full border border-green-500/20"
                  >
                    <Camera size={14} />
                    <span className="text-[10px] font-bold uppercase tracking-wider">AI Identify</span>
                  </button>
                </div>
                <div className="relative" id="search-container">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-600" size={18} />
                  <input 
                    type="text" 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="e.g. Realme 8s 5G..." 
                    className="w-full bg-zinc-900 border-2 border-zinc-800 rounded-2xl py-4 pl-12 pr-4 text-sm focus:outline-none focus:border-green-500/50 transition-all font-medium"
                  />
                </div>
              </div>

              {/* Search Suggestions */}
              <div className="space-y-2">
                {filteredModels.map(model => (
                  <button 
                    key={model.id}
                    onClick={() => handleSelect(model)}
                    className="w-full p-4 bg-zinc-900/30 hover:bg-green-500/10 border border-zinc-800 rounded-2xl flex items-center justify-between group transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <Smartphone size={18} className="text-zinc-500 group-hover:text-green-500" />
                      <span className="text-sm font-medium">{model.name}</span>
                    </div>
                    <ChevronRight size={16} className="text-zinc-700" />
                  </button>
                ))}
              </div>

              {/* History / Recents */}
              {!searchQuery && history.length > 0 && (
                <div className="space-y-4 pt-4">
                  <div className="flex items-center gap-2 text-zinc-500">
                    <History size={14} />
                    <span className="text-xs font-bold uppercase tracking-widest">Recent Searches</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {history.map(item => (
                      <button 
                        key={item}
                        onClick={() => setSearchQuery(item)}
                        className="px-3 py-1.5 bg-zinc-900 rounded-full text-xs text-zinc-400 hover:text-white transition-colors border border-zinc-800"
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Promo Banner */}
              {!searchQuery && (
                <div className="p-5 bg-gradient-to-br from-green-900/20 to-zinc-900 border border-green-500/20 rounded-[2rem] space-y-3 mt-4">
                  <div className="flex items-start justify-between">
                    <div className="p-2 bg-green-500/20 rounded-xl">
                      <Sparkles className="text-green-500" size={20} />
                    </div>
                    <span className="text-[10px] font-mono text-green-500/50 bg-green-500/5 px-2 py-0.5 rounded">NEW FEATURE</span>
                  </div>
                  <div>
                    <h3 className="text-sm font-bold">Universal Fitment</h3>
                    <p className="text-xs text-zinc-400 leading-relaxed">Save money by finding cheaper alternative glass models that fit your display perfectly.</p>
                  </div>
                </div>
              )}
            </motion.div>
          ) : (
            <motion.div 
              key="detail-view"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6 flex-1 pb-10"
            >
              {/* Selected Model Header */}
              <div className="p-6 bg-zinc-900 rounded-[2.5rem] border border-zinc-800 space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-green-500/10 rounded-2xl flex items-center justify-center border border-green-500/20">
                    <Smartphone className="text-green-500" size={24} />
                  </div>
                  <div>
                    <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">{selectedModel.brand}</p>
                    <h2 className="text-lg font-bold">{selectedModel.name}</h2>
                  </div>
                </div>
                <div className="h-px bg-zinc-800" />
                <div className="flex justify-around text-center">
                  <div>
                    <p className="text-[10px] text-zinc-500 mb-1">GLASS MODEL</p>
                    <p className="text-xs font-mono text-zinc-300">{selectedModel.glassGroupId.split('-')[1].toUpperCase()}</p>
                  </div>
                  <div className="w-px bg-zinc-800" />
                  <div>
                    <p className="text-[10px] text-zinc-500 mb-1">COVER TYPE</p>
                    <p className="text-xs font-mono text-zinc-300">{selectedModel.coverGroupId.split('-')[1].toUpperCase()}</p>
                  </div>
                </div>
              </div>

              {/* Compatibility Lists */}
              <div className="space-y-4">
                <CompatibilitySection 
                  title="Alternative Glass" 
                  icon={<ShieldCheck size={18} className="text-blue-500" />}
                  models={getCompatible(selectedModel.glassGroupId).filter(m => m !== selectedModel.name)}
                />
                
                <CompatibilitySection 
                  title="Alternative Covers" 
                  icon={<CaseLower size={18} className="text-orange-500" />}
                  models={getCompatible(selectedModel.coverGroupId).filter(m => m !== selectedModel.name)}
                />
              </div>

              {/* Disclaimer */}
              <div className="p-4 bg-zinc-900/50 rounded-2xl border border-zinc-800/50 flex gap-3">
                <Info size={16} className="text-zinc-600 shrink-0" />
                <p className="text-[10px] text-zinc-500 leading-tight">
                  Compatibility is based on physical dimensions. Minor variations in sensor or camera cutouts may occur on non-original glass.
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Camera Modal */}
      <AnimatePresence>
        {isCameraOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-50 bg-black flex flex-col"
          >
            <div className="relative flex-1">
              <video 
                ref={videoRef} 
                autoPlay 
                playsInline 
                className="w-full h-full object-cover"
              />
              <canvas ref={canvasRef} className="hidden" />
              
              {/* Overlay */}
              <div className="absolute inset-0 border-[40px] border-black/40 flex items-center justify-center pointer-events-none">
                <div className="w-full aspect-[9/16] border-2 border-white/20 rounded-3xl" />
              </div>

              <button 
                onClick={closeCamera}
                className="absolute top-12 right-6 p-3 bg-black/50 backdrop-blur-md rounded-full text-white"
              >
                <X size={24} />
              </button>

              <div className="absolute bottom-12 left-0 right-0 flex flex-col items-center gap-6 px-6">
                <div className="text-center space-y-1">
                  <p className="text-white font-bold text-sm">Visual Identification</p>
                  <p className="text-white/60 text-xs">Position the back of the phone inside the frame</p>
                </div>

                <button 
                  onClick={captureAndIdentify}
                  disabled={isIdentifying}
                  className="w-20 h-20 bg-white rounded-full flex items-center justify-center p-1 relative overflow-hidden"
                >
                  <div className="w-full h-full border-4 border-black rounded-full flex items-center justify-center">
                    {isIdentifying ? (
                      <Loader2 className="animate-spin text-black" size={32} />
                    ) : (
                      <div className="w-4 h-4 bg-green-500 rounded-sm" />
                    )}
                  </div>
                  {isIdentifying && (
                    <motion.div 
                      className="absolute inset-x-0 top-0 h-1 bg-green-500"
                      animate={{ top: ['0%', '100%'] }}
                      transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
                    />
                  )}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </MobileShell>
  );
}

function CompatibilitySection({ title, icon, models }: { title: string, icon: React.ReactNode, models: string[] }) {
  if (models.length === 0) return null;

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2 px-2">
        {icon}
        <h3 className="text-xs font-bold text-zinc-400 uppercase tracking-widest">{title}</h3>
      </div>
      <div className="grid grid-cols-1 gap-2">
        {models.map((model, idx) => (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.05 }}
            key={model}
            className="p-4 bg-zinc-900 border border-zinc-800 rounded-2xl flex items-center justify-between"
          >
            <span className="text-sm font-medium text-white">{model}</span>
            <div className="px-2 py-1 bg-green-500/10 rounded text-[10px] font-bold text-green-500 border border-green-500/20">
              100% FIT
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

