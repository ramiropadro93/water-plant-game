'use client';

import { PlantHealthStatus } from '@/types/game';

interface PlantProps {
  status: PlantHealthStatus;
  healthLevel: number;
  className?: string;
}

export const Plant = ({ status, healthLevel, className = '' }: PlantProps) => {
  const getPlantSVG = () => {
    const baseClasses = "w-32 h-32 mx-auto transition-all duration-500";
    
    switch (status) {
      case 'healthy':
        return (
          <svg viewBox="0 0 100 100" className={`${baseClasses} ${className}`}>
            {/* Maceta */}
            <rect x="35" y="70" width="30" height="20" fill="#8B4513" rx="2"/>
            <rect x="30" y="75" width="40" height="15" fill="#A0522D" rx="2"/>
            
            {/* Tierra */}
            <ellipse cx="50" cy="70" rx="20" ry="8" fill="#8B4513"/>
            
            {/* Tallo principal */}
            <rect x="48" y="40" width="4" height="30" fill="#228B22"/>
            
            {/* Hojas saludables */}
            <ellipse cx="35" cy="45" rx="12" ry="8" fill="#32CD32" transform="rotate(-30 35 45)"/>
            <ellipse cx="65" cy="45" rx="12" ry="8" fill="#32CD32" transform="rotate(30 65 45)"/>
            <ellipse cx="30" cy="55" rx="10" ry="6" fill="#32CD32" transform="rotate(-45 30 55)"/>
            <ellipse cx="70" cy="55" rx="10" ry="6" fill="#32CD32" transform="rotate(45 70 55)"/>
            <ellipse cx="25" cy="65" rx="8" ry="5" fill="#32CD32" transform="rotate(-60 25 65)"/>
            <ellipse cx="75" cy="65" rx="8" ry="5" fill="#32CD32" transform="rotate(60 75 65)"/>
            
            {/* Flores */}
            <circle cx="45" cy="35" r="3" fill="#FFB6C1"/>
            <circle cx="55" cy="35" r="3" fill="#FFB6C1"/>
            <circle cx="50" cy="30" r="2" fill="#FFB6C1"/>
          </svg>
        );
        
      case 'slightly_dry':
        return (
          <svg viewBox="0 0 100 100" className={`${baseClasses} ${className}`}>
            {/* Maceta */}
            <rect x="35" y="70" width="30" height="20" fill="#8B4513" rx="2"/>
            <rect x="30" y="75" width="40" height="15" fill="#A0522D" rx="2"/>
            
            {/* Tierra */}
            <ellipse cx="50" cy="70" rx="20" ry="8" fill="#8B4513"/>
            
            {/* Tallo principal */}
            <rect x="48" y="40" width="4" height="30" fill="#228B22"/>
            
            {/* Hojas mixtas (algunas secas) */}
            <ellipse cx="35" cy="45" rx="12" ry="8" fill="#8FBC8F" transform="rotate(-30 35 45)"/>
            <ellipse cx="65" cy="45" rx="12" ry="8" fill="#8FBC8F" transform="rotate(30 65 45)"/>
            <ellipse cx="30" cy="55" rx="10" ry="6" fill="#D2B48C" transform="rotate(-45 30 55)"/>
            <ellipse cx="70" cy="55" rx="10" ry="6" fill="#D2B48C" transform="rotate(45 70 55)"/>
            <ellipse cx="25" cy="65" rx="8" ry="5" fill="#32CD32" transform="rotate(-60 25 65)"/>
            <ellipse cx="75" cy="65" rx="8" ry="5" fill="#32CD32" transform="rotate(60 75 65)"/>
          </svg>
        );
        
      case 'dry':
        return (
          <svg viewBox="0 0 100 100" className={`${baseClasses} ${className}`}>
            {/* Maceta */}
            <rect x="35" y="70" width="30" height="20" fill="#8B4513" rx="2"/>
            <rect x="30" y="75" width="40" height="15" fill="#A0522D" rx="2"/>
            
            {/* Tierra */}
            <ellipse cx="50" cy="70" rx="20" ry="8" fill="#8B4513"/>
            
            {/* Tallo principal */}
            <rect x="48" y="40" width="4" height="30" fill="#8FBC8F"/>
            
            {/* Hojas secas */}
            <ellipse cx="35" cy="45" rx="12" ry="8" fill="#D2B48C" transform="rotate(-30 35 45)"/>
            <ellipse cx="65" cy="45" rx="12" ry="8" fill="#D2B48C" transform="rotate(30 65 45)"/>
            <ellipse cx="30" cy="55" rx="10" ry="6" fill="#D2B48C" transform="rotate(-45 30 55)"/>
            <ellipse cx="70" cy="55" rx="10" ry="6" fill="#D2B48C" transform="rotate(45 70 55)"/>
            <ellipse cx="25" cy="65" rx="8" ry="5" fill="#D2B48C" transform="rotate(-60 25 65)"/>
            <ellipse cx="75" cy="65" rx="8" ry="5" fill="#D2B48C" transform="rotate(60 75 65)"/>
          </svg>
        );
        
      case 'urgent':
        return (
          <svg viewBox="0 0 100 100" className={`${baseClasses} ${className}`}>
            {/* Maceta */}
            <rect x="35" y="70" width="30" height="20" fill="#8B4513" rx="2"/>
            <rect x="30" y="75" width="40" height="15" fill="#A0522D" rx="2"/>
            
            {/* Tierra seca */}
            <ellipse cx="50" cy="70" rx="20" ry="8" fill="#A0522D"/>
            
            {/* Tallo principal */}
            <rect x="48" y="40" width="4" height="30" fill="#D2B48C"/>
            
            {/* Hojas muy secas */}
            <ellipse cx="35" cy="45" rx="12" ry="8" fill="#D2B48C" transform="rotate(-30 35 45)"/>
            <ellipse cx="65" cy="45" rx="12" ry="8" fill="#D2B48C" transform="rotate(30 65 45)"/>
            <ellipse cx="30" cy="55" rx="10" ry="6" fill="#D2B48C" transform="rotate(-45 30 55)"/>
            <ellipse cx="70" cy="55" rx="10" ry="6" fill="#D2B48C" transform="rotate(45 70 55)"/>
            <ellipse cx="25" cy="65" rx="8" ry="5" fill="#D2B48C" transform="rotate(-60 25 65)"/>
            <ellipse cx="75" cy="65" rx="8" ry="5" fill="#D2B48C" transform="rotate(60 75 65)"/>
            
            {/* Signos de urgencia */}
            <text x="50" y="20" textAnchor="middle" className="text-red-500 text-xs font-bold">⚠️</text>
          </svg>
        );
        
      case 'dying':
        return (
          <svg viewBox="0 0 100 100" className={`${baseClasses} ${className}`}>
            {/* Maceta */}
            <rect x="35" y="70" width="30" height="20" fill="#8B4513" rx="2"/>
            <rect x="30" y="75" width="40" height="15" fill="#A0522D" rx="2"/>
            
            {/* Tierra muy seca */}
            <ellipse cx="50" cy="70" rx="20" ry="8" fill="#A0522D"/>
            
            {/* Tallo principal */}
            <rect x="48" y="40" width="4" height="30" fill="#D2B48C"/>
            
            {/* Hojas moribundas */}
            <ellipse cx="35" cy="45" rx="12" ry="8" fill="#D2B48C" transform="rotate(-30 35 45)"/>
            <ellipse cx="65" cy="45" rx="12" ry="8" fill="#D2B48C" transform="rotate(30 65 45)"/>
            <ellipse cx="30" cy="55" rx="10" ry="6" fill="#D2B48C" transform="rotate(-45 30 55)"/>
            <ellipse cx="70" cy="55" rx="10" ry="6" fill="#D2B48C" transform="rotate(45 70 55)"/>
            <ellipse cx="25" cy="65" rx="8" ry="5" fill="#D2B48C" transform="rotate(-60 25 65)"/>
            <ellipse cx="75" cy="65" rx="8" ry="5" fill="#D2B48C" transform="rotate(60 75 65)"/>
            
            {/* Signos de muerte inminente */}
            <text x="50" y="20" textAnchor="middle" className="text-red-600 text-sm font-bold">💀</text>
          </svg>
        );
        
      case 'dead':
        return (
          <svg viewBox="0 0 100 100" className={`${baseClasses} ${className}`}>
            {/* Maceta */}
            <rect x="35" y="70" width="30" height="20" fill="#8B4513" rx="2"/>
            <rect x="30" y="75" width="40" height="15" fill="#A0522D" rx="2"/>
            
            {/* Tierra seca */}
            <ellipse cx="50" cy="70" rx="20" ry="8" fill="#A0522D"/>
            
            {/* Tallo muerto */}
            <rect x="48" y="40" width="4" height="30" fill="#8B4513"/>
            
            {/* Hojas muertas */}
            <ellipse cx="35" cy="45" rx="12" ry="8" fill="#8B4513" transform="rotate(-30 35 45)"/>
            <ellipse cx="65" cy="45" rx="12" ry="8" fill="#8B4513" transform="rotate(30 65 45)"/>
            <ellipse cx="30" cy="55" rx="10" ry="6" fill="#8B4513" transform="rotate(-45 30 55)"/>
            <ellipse cx="70" cy="55" rx="10" ry="6" fill="#8B4513" transform="rotate(45 70 55)"/>
            <ellipse cx="25" cy="65" rx="8" ry="5" fill="#8B4513" transform="rotate(-60 25 65)"/>
            <ellipse cx="75" cy="65" rx="8" ry="5" fill="#8B4513" transform="rotate(60 75 65)"/>
            
            {/* Cruz de muerte */}
            <text x="50" y="20" textAnchor="middle" className="text-gray-600 text-lg font-bold">☠️</text>
          </svg>
        );
        
      default:
        return null;
    }
  };

  const getStatusMessage = () => {
    switch (status) {
      case 'healthy':
        return "¡Tu planta está muy feliz! 🌱";
      case 'slightly_dry':
        return "Tu planta necesita un poco más de agua 💧";
      case 'dry':
        return "Tu planta se está secando... 😰";
      case 'urgent':
        return "¡URGENTE! Tu planta necesita agua YA! 🚨";
      case 'dying':
        return "Tu planta está muriendo... 😢";
      case 'dead':
        return "Tu planta ha muerto... 💀";
      default:
        return "";
    }
  };

  const getStatusColor = () => {
    switch (status) {
      case 'healthy':
        return "text-green-600";
      case 'slightly_dry':
        return "text-yellow-600";
      case 'dry':
        return "text-orange-600";
      case 'urgent':
        return "text-red-500";
      case 'dying':
        return "text-red-700";
      case 'dead':
        return "text-gray-600";
      default:
        return "text-gray-600";
    }
  };

  return (
    <div className="text-center">
      {getPlantSVG()}
      <div className="mt-4">
        <p className={`text-lg font-semibold ${getStatusColor()}`}>
          {getStatusMessage()}
        </p>
        <p className="text-sm text-gray-600 mt-1">
          Nivel de salud: {healthLevel}/24
        </p>
      </div>
    </div>
  );
};
