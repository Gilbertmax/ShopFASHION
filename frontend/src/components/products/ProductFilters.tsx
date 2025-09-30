import React from 'react';
import { Sliders, X } from 'lucide-react';
import { FilterOptions } from '../../types';

interface ProductFiltersProps {
  filters: FilterOptions;
  onFilterChange: (key: keyof FilterOptions, value: any) => void;
  onClear: () => void;
}

export default function ProductFilters({ filters, onFilterChange, onClear }: ProductFiltersProps) {
  return (
    <div className="bg-white p-4 rounded-lg shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center">
          <Sliders className="h-5 w-5 mr-2" />
          <h3 className="font-semibold">Filtros</h3>
        </div>
        <button
          onClick={onClear}
          className="text-sm text-gray-500 hover:text-gray-700 flex items-center"
        >
          <X className="h-4 w-4 mr-1" />
          Limpiar
        </button>
      </div>

      {/* Price Range */}
      <div className="mb-4">
        <label className="block text-sm font-medium mb-2">Precio</label>
        <div className="flex items-center space-x-2">
          <input
            type="range"
            min="0"
            max="1000"
            value={filters.priceRange[1]}
            onChange={(e) => onFilterChange('priceRange', [0, Number(e.target.value)])}
            className="w-full"
          />
          <span className="text-sm">€{filters.priceRange[1]}</span>
        </div>
      </div>

      {/* Sizes */}
      <div className="mb-4">
        <label className="block text-sm font-medium mb-2">Tallas</label>
        <div className="flex flex-wrap gap-2">
          {['XS', 'S', 'M', 'L', 'XL'].map((size) => (
            <button
              key={size}
              onClick={() => {
                const newSizes = filters.sizes.includes(size)
                  ? filters.sizes.filter(s => s !== size)
                  : [...filters.sizes, size];
                onFilterChange('sizes', newSizes);
              }}
              className={`px-3 py-1 rounded-full text-sm ${
                filters.sizes.includes(size)
                  ? 'bg-gray-900 text-white'
                  : 'bg-gray-100 text-gray-800'
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      {/* Colors */}
      <div>
        <label className="block text-sm font-medium mb-2">Colores</label>
        <div className="flex flex-wrap gap-2">
          {['black', 'white', 'red', 'blue', 'green'].map((color) => (
            <button
              key={color}
              onClick={() => {
                const newColors = filters.colors.includes(color)
                  ? filters.colors.filter(c => c !== color)
                  : [...filters.colors, color];
                onFilterChange('colors', newColors);
              }}
              className={`w-8 h-8 rounded-full border-2 ${
                filters.colors.includes(color)
                  ? 'border-gray-900'
                  : 'border-transparent'
              }`}
              style={{ backgroundColor: color }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}