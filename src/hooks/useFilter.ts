/**
 * Custom hook for product filtering
 */

import { useState, useCallback, useEffect } from 'react';
import type { Product, FilterOptions } from '../types';
import * as productService from '../services/productService';

export const useFilter = () => {
  const [filters, setFilters] = useState<FilterOptions>({});
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Apply filters whenever they change
  useEffect(() => {
    const applyFilters = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const result = await productService.getProducts(filters, {
          page: 1,
          pageSize: 100,
        });
        setFilteredProducts(result.data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to apply filters');
      } finally {
        setIsLoading(false);
      }
    };

    applyFilters();
  }, [filters]);

  const setCategory = useCallback((category: string | undefined) => {
    setFilters((prev) => ({ ...prev, category }));
  }, []);

  const setPriceRange = useCallback(
    (minPrice?: number, maxPrice?: number) => {
      setFilters((prev) => ({ ...prev, minPrice, maxPrice }));
    },
    []
  );

  const setSearchTerm = useCallback((searchTerm: string | undefined) => {
    setFilters((prev) => ({ ...prev, searchTerm }));
  }, []);

  const setInStockOnly = useCallback((inStockOnly: boolean) => {
    setFilters((prev) => ({ ...prev, inStockOnly }));
  }, []);

  const setSortBy = useCallback(
    (sortBy: 'price-asc' | 'price-desc' | 'newest' | 'rating' | undefined) => {
      setFilters((prev) => ({ ...prev, sortBy }));
    },
    []
  );

  const clearFilters = useCallback(() => {
    setFilters({});
  }, []);

  return {
    filters,
    filteredProducts,
    isLoading,
    error,
    setCategory,
    setPriceRange,
    setSearchTerm,
    setInStockOnly,
    setSortBy,
    clearFilters,
  };
};
