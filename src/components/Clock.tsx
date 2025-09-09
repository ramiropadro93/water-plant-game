'use client';

import { useState, useEffect } from 'react';

interface ClockProps {
  className?: string;
}

export const Clock = ({ className = '' }: ClockProps) => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('es-ES', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('es-ES', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const getGreeting = () => {
    const hour = time.getHours();
    if (hour < 12) return 'Buenos días';
    if (hour < 18) return 'Buenas tardes';
    return 'Buenas noches';
  };

  return (
    <div className={`text-center ${className}`}>
      <div className="bg-white rounded-lg shadow-lg p-6 border-2 border-blue-200">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          {getGreeting()}! ☀️
        </h2>
        <div className="text-4xl font-mono font-bold text-blue-600 mb-2">
          {formatTime(time)}
        </div>
        <div className="text-lg text-gray-600 capitalize">
          {formatDate(time)}
        </div>
      </div>
    </div>
  );
};
