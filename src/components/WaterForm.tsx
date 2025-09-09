'use client';

import { useState } from 'react';

interface WaterFormProps {
  onAddWater: (glasses: number) => void;
  isOpen: boolean;
  onClose: () => void;
  currentGlasses: number;
  targetGlasses: number;
}

export const WaterForm = ({ onAddWater, isOpen, onClose, currentGlasses, targetGlasses }: WaterFormProps) => {
  const [glasses, setGlasses] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (glasses <= 0) return;

    setIsSubmitting(true);
    onAddWater(glasses);
    setGlasses(1);
    setIsSubmitting(false);
    onClose();
  };

  const quickAdd = (amount: number) => {
    setIsSubmitting(true);
    onAddWater(amount);
    setIsSubmitting(false);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-md mx-4">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-2xl font-bold text-gray-800">
            💧 Registrar Agua
          </h3>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 text-2xl"
          >
            ×
          </button>
        </div>

        <div className="mb-6">
          <div className="bg-blue-50 rounded-lg p-4 mb-4">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium text-gray-600">Progreso de hoy:</span>
              <span className="text-sm font-bold text-blue-600">
                {currentGlasses}/{targetGlasses} vasos
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                style={{ width: `${Math.min((currentGlasses / targetGlasses) * 100, 100)}%` }}
              ></div>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="glasses" className="block text-sm font-medium text-gray-700 mb-2">
              ¿Cuántos vasos de agua tomaste?
            </label>
            <input
              type="number"
              id="glasses"
              min="1"
              max="10"
              value={glasses}
              onChange={(e) => setGlasses(Math.max(1, parseInt(e.target.value) || 1))}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              disabled={isSubmitting}
            />
          </div>

          <div className="grid grid-cols-2 gap-2 mb-4">
            <button
              type="button"
              onClick={() => quickAdd(1)}
              disabled={isSubmitting}
              className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 disabled:opacity-50 transition-colors"
            >
              1 vaso
            </button>
            <button
              type="button"
              onClick={() => quickAdd(2)}
              disabled={isSubmitting}
              className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 disabled:opacity-50 transition-colors"
            >
              2 vasos
            </button>
            <button
              type="button"
              onClick={() => quickAdd(3)}
              disabled={isSubmitting}
              className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 disabled:opacity-50 transition-colors"
            >
              3 vasos
            </button>
            <button
              type="button"
              onClick={() => quickAdd(5)}
              disabled={isSubmitting}
              className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 disabled:opacity-50 transition-colors"
            >
              5 vasos
            </button>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-green-500 text-white py-2 px-4 rounded-md hover:bg-green-600 disabled:opacity-50 transition-colors font-medium"
          >
            {isSubmitting ? 'Registrando...' : 'Registrar Agua 💧'}
          </button>
        </form>

        <div className="mt-4 text-center">
          <p className="text-sm text-gray-500">
            💡 Recuerda: 8 vasos de agua al día mantienen tu planta feliz
          </p>
        </div>
      </div>
    </div>
  );
};
