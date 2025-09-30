import { useState, useCallback } from 'react';
import { FilterOptions } from '../types';

const initialFilters: FilterOptions = {
  category: [],
  priceRange: [0, 1000],
  sizes: [],
  colors: [],
};

export function useFilters() {
  const [filters, setFilters] = useState<FilterOptions>(initialFilters);

  const updateFilter = useCallback((key: keyof FilterOptions, value: any) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  }, []);

  const clearFilters = useCallback(() => {
    setFilters(initialFilters);
  }, []);

  return { filters, updateFilter, clearFilters };
}