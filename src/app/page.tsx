'use client';

import { useState } from 'react';
import { usePlantGame } from '@/hooks/usePlantGame';
import { Plant } from '@/components/Plant';
import { Clock } from '@/components/Clock';
import { WaterForm } from '@/components/WaterForm';
import { Stats } from '@/components/Stats';

export default function Home() {
  const { plant, addWater, getGameStats } = usePlantGame();
  const [isWaterFormOpen, setIsWaterFormOpen] = useState(false);
  const stats = getGameStats();

  const handleAddWater = (glasses: number) => {
    addWater(glasses);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-bold text-gray-800">
              🌱 Juego de Hidratación
            </h1>
            <div className="text-sm text-gray-600">
              Mantén tu planta viva bebiendo agua
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Columna izquierda - Reloj */}
          <div className="lg:col-span-1">
            <Clock />
          </div>

          {/* Columna central - Planta */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-lg p-8 text-center">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">
                Tu Planta Virtual
              </h2>
              <Plant 
                status={stats.plantStatus} 
                healthLevel={plant.healthLevel}
                className="mb-6"
              />
              
              <button
                onClick={() => setIsWaterFormOpen(true)}
                disabled={!plant.isAlive}
                className="bg-blue-500 hover:bg-blue-600 disabled:bg-gray-400 disabled:cursor-not-allowed text-white font-bold py-3 px-6 rounded-lg transition-colors duration-200 shadow-lg hover:shadow-xl transform hover:scale-105 disabled:transform-none disabled:shadow-lg"
              >
                {plant.isAlive ? '💧 Dar Agua' : '💀 Planta Muerta'}
              </button>
              
              {!plant.isAlive && (
                <div className="mt-4">
                  <button
                    onClick={() => window.location.reload()}
                    className="bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded-lg transition-colors duration-200"
                  >
                    🌱 Revivir Planta
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Columna derecha - Estadísticas */}
          <div className="lg:col-span-1">
            <Stats stats={stats} />
          </div>
        </div>

        {/* Información adicional */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h3 className="text-xl font-bold text-gray-800 mb-4">
              🎯 Objetivo del Juego
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Tu planta virtual necesita 8 vasos de agua al día para mantenerse saludable. 
              Cada vaso que bebas se convierte en hidratación para tu planta. 
              Si no bebes suficiente agua, tu planta comenzará a secarse y eventualmente morirá.
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6">
            <h3 className="text-xl font-bold text-gray-800 mb-4">
              🌿 Estados de la Planta
            </h3>
            <ul className="text-gray-600 space-y-2">
              <li>🌱 <strong>Saludable:</strong> 0-5 vasos faltantes</li>
              <li>🌿 <strong>Ligeramente seca:</strong> 5-10 vasos faltantes</li>
              <li>🍂 <strong>Secándose:</strong> 10-15 vasos faltantes</li>
              <li>⚠️ <strong>Urgencia hídrica:</strong> 15-20 vasos faltantes</li>
              <li>💀 <strong>Moribunda:</strong> 20-24 vasos faltantes</li>
              <li>☠️ <strong>Muerta:</strong> 24+ vasos faltantes</li>
            </ul>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="text-center text-gray-600">
            <p>💧 ¡Recuerda beber agua regularmente para mantenerte hidratado! 💧</p>
            <p className="text-sm mt-2">
              Hecho con ❤️ para fomentar hábitos saludables
            </p>
          </div>
        </div>
      </footer>

      {/* Modal de formulario de agua */}
      <WaterForm
        onAddWater={handleAddWater}
        isOpen={isWaterFormOpen}
        onClose={() => setIsWaterFormOpen(false)}
        currentGlasses={stats.totalGlassesToday}
        targetGlasses={stats.targetGlasses}
      />
    </div>
  );
}