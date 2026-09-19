"use client";

import React, { useState, useEffect } from 'react';

export default function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState({ hours: 0, minutes: 0, seconds: 0 });
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    
    // Set a random end time for today, usually 4-6 hours from now for urgency
    const endTime = new Date();
    endTime.setHours(23, 59, 59, 999);

    const updateTimer = () => {
      const now = new Date();
      const diff = endTime.getTime() - now.getTime();

      if (diff <= 0) {
        setTimeLeft({ hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const m = Math.floor((diff / 1000 / 60) % 60);
      const s = Math.floor((diff / 1000) % 60);

      setTimeLeft({ hours: h, minutes: m, seconds: s });
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);
    return () => clearInterval(interval);
  }, []);

  if (!isMounted) return <div className="h-[40px] bg-red-50/50 rounded-xl mb-4 animate-pulse"></div>;

  return (
    <div className="bg-[#FFF5F5] border border-[#FFE0E0] rounded-xl p-3 flex flex-col md:flex-row items-center justify-between gap-3 mb-4 mt-2">
      <div className="flex items-center gap-2">
        <span className="material-symbols-outlined text-[#CC0C39] animate-pulse">local_fire_department</span>
        <span className="font-bold text-[#CC0C39] text-sm">Flash Sale Ends In:</span>
      </div>
      
      <div className="flex items-center gap-1.5 font-bold text-white text-sm">
        <div className="bg-[#CC0C39] rounded-md w-8 h-8 flex items-center justify-center shadow-sm">
          {timeLeft.hours.toString().padStart(2, '0')}
        </div>
        <span className="text-[#CC0C39]">:</span>
        <div className="bg-[#CC0C39] rounded-md w-8 h-8 flex items-center justify-center shadow-sm">
          {timeLeft.minutes.toString().padStart(2, '0')}
        </div>
        <span className="text-[#CC0C39]">:</span>
        <div className="bg-[#CC0C39] rounded-md w-8 h-8 flex items-center justify-center shadow-sm">
          {timeLeft.seconds.toString().padStart(2, '0')}
        </div>
      </div>
    </div>
  );
}
