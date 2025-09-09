'use client';

import { GameStats } from '@/types/game';

interface StatsProps {
  stats: GameStats;
  className?: string;
}

export const Stats = ({ stats, className = '' }: StatsProps) => {
  const { totalGlassesToday, targetGlasses, plantStatus, daysAlive } = stats;
  
  const getProgressPercentage = () => {
    return Math.min((totalGlassesToday / targetGlasses) * 100, 100);
  };

  const getProgressColor = () => {
    const percentage = getProgressPercentage();
    if (percentage >= 100) return 'bg-green-500';
    if (percentage >= 75) return 'bg-blue-500';
    if (percentage >= 50) return 'bg-yellow-500';
    if (percentage >= 25) return 'bg-orange-500';
    return 'bg-red-500';
  };

  const getStatusIcon = () => {
    switch (plantStatus) {
      case 'healthy':
        return '🌱';
      case 'slightly_dry':
        return '🌿';
      case 'dry':
        return '🍂';
      case 'urgent':
        return '⚠️';
      case 'dying':
        return '💀';
      case 'dead':
        return '☠️';
      default:
        return '🌱';
    }
  };

  const getStatusText = () => {
    switch (plantStatus) {
      case 'healthy':
        return 'Saludable';
      case 'slightly_dry':
        return 'Ligeramente seca';
      case 'dry':
        return 'Secándose';
      case 'urgent':
        return 'Urgencia hídrica';
      case 'dying':
        return 'Moribunda';
      case 'dead':
        return 'Muerta';
      default:
        return 'Desconocido';
    }
  };

  return (
    <div className={`bg-white rounded-lg shadow-lg p-6 ${className}`}>
      <h3 className="text-xl font-bold text-gray-800 mb-4 text-center">
        📊 Estadísticas del Día
      </h3>
      
      <div className="space-y-4">
        {/* Progreso de hidratación */}
        <div>
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-gray-600">
              Hidratación de hoy
            </span>
            <span className="text-sm font-bold text-gray-800">
              {totalGlassesToday}/{targetGlasses} vasos
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div
              className={`h-3 rounded-full transition-all duration-500 ${getProgressColor()}`}
              style={{ width: `${getProgressPercentage()}%` }}
            ></div>
          </div>
          <p className="text-xs text-gray-500 mt-1">
            {getProgressPercentage().toFixed(0)}% completado
          </p>
        </div>

        {/* Estado de la planta */}
        <div className="bg-gray-50 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <span className="text-2xl">{getStatusIcon()}</span>
              <div>
                <p className="font-medium text-gray-800">Estado de la planta</p>
                <p className="text-sm text-gray-600">{getStatusText()}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Días de vida */}
        <div className="bg-blue-50 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <span className="text-2xl">📅</span>
              <div>
                <p className="font-medium text-gray-800">Días de vida</p>
                <p className="text-sm text-gray-600">{daysAlive} días</p>
              </div>
            </div>
          </div>
        </div>

        {/* Consejos */}
        <div className="bg-yellow-50 rounded-lg p-4">
          <div className="flex items-start space-x-2">
            <span className="text-2xl">💡</span>
            <div>
              <p className="font-medium text-gray-800 mb-1">Consejo del día</p>
              <p className="text-sm text-gray-600">
                {totalGlassesToday < targetGlasses
                  ? `Te faltan ${targetGlasses - totalGlassesToday} vasos para mantener tu planta feliz`
                  : '¡Excelente! Tu planta está muy contenta con tu hidratación'
                }
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
