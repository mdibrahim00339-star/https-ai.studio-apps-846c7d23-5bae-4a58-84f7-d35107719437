import React from 'react';
import { motion } from 'motion/react';

interface MobileShellProps {
  children: React.ReactNode;
}

export const MobileShell: React.FC<MobileShellProps> = ({ children }) => {
  return (
    <div className="min-h-screen bg-[#0F0F0F] text-[#E0E0E0] font-sans selection:bg-[#4CAF50] selection:text-white overflow-hidden flex flex-col items-center justify-center p-4">
      {/* Phone Frame */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-[420px] h-[820px] max-h-[92vh] bg-[#1A1A1A] rounded-[3rem] border-[8px] border-[#2A2A2A] shadow-2xl relative overflow-hidden flex flex-col"
        id="phone-frame"
      >
        {/* Status Bar */}
        <div className="h-10 flex items-center justify-between px-8 pt-4">
          <span className="text-xs font-medium">12:00</span>
          <div className="flex gap-1.5 items-center">
            <div className="w-4 h-4 rounded-full bg-white/10" />
            <div className="w-4 h-4 rounded-full bg-white/10" />
            <div className="w-8 h-4 rounded-full bg-white/10" />
          </div>
        </div>

        {/* Notch */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-[#2A2A2A] rounded-b-2xl z-20" />

        {/* Dynamic Content */}
        <div className="flex-1 overflow-y-auto px-6 py-4 scrollbar-hide">
          {children}
        </div>

        {/* Navigation Bar (Software Buttons) */}
        <div className="h-14 flex items-center justify-around px-8 pb-2">
          <div className="w-12 h-1 bg-white/20 rounded-full" />
        </div>
      </motion.div>
    </div>
  );
};
