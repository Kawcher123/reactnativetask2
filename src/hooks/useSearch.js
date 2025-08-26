import { useState, useEffect, useCallback, useMemo } from 'react';
import { useAsyncStorage } from './useAsyncStorage';

export const useSearch = (items = [], searchFields = ['title', 'content']) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchHistory, setSearchHistory] = useState([]);
  const [recentSearches, setRecentSearches] = useState([]);
  const [searchFilters, setSearchFilters] = useState({});
  const [isSearching, setIsSearching] = useState(false);
  const [searchResults, setSearchResults] = useState([]);
  const [searchStats, setSearchStats] = useState({
    totalResults: 0,
    searchTime: 0,
    lastSearch: null,
  });

  // Load search history from storage
  const { value: storedHistory, setValue: saveSearchHistory } = useAsyncStorage('searchHistory', []);

  // Load search history on mount
  useEffect(() => {
    if (storedHistory) {
      setSearchHistory(storedHistory);
      setRecentSearches(storedHistory.slice(0, 5)); // Keep last 5 searches
    }
  }, [storedHistory]);

  // Debounced search function
  const debouncedSearch = useCallback((query, itemsToSearch = items) => {
    let timeoutId;
    return () => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        performSearch(query, itemsToSearch);
      }, 300); // 300ms debounce
    };
  }, [items, performSearch]);

  // Perform the actual search
  const performSearch = useCallback((query, itemsToSearch = items) => {
    if (!query.trim()) {
      setSearchResults([]);
      setSearchStats({
        totalResults: 0,
        searchTime: 0,
        lastSearch: null,
      });
      return;
    }

    const startTime = Date.now();
    setIsSearching(true);

    try {
      const results = itemsToSearch.filter(item => {
        // Check if item matches search query
        const matchesQuery = searchFields.some(field => {
          const fieldValue = item[field];
          if (!fieldValue) return false;
          
          const fieldStr = String(fieldValue).toLowerCase();
          const queryLower = query.toLowerCase();
          
          // Exact match
          if (fieldStr === queryLower) return true;
          
          // Contains query
          if (fieldStr.includes(queryLower)) return true;
          
          // Word boundary search
          const words = queryLower.split(' ').filter(word => word.length > 0);
          return words.every(word => fieldStr.includes(word));
        });

        // Apply filters
        const matchesFilters = Object.entries(searchFilters).every(([filterKey, filterValue]) => {
          if (!filterValue || filterValue === '') return true;
          
          const itemValue = item[filterKey];
          if (Array.isArray(filterValue)) {
            return filterValue.some(val => 
              Array.isArray(itemValue) 
                ? itemValue.includes(val)
                : itemValue === val
            );
          }
          
          return String(itemValue).toLowerCase().includes(String(filterValue).toLowerCase());
        });

        return matchesQuery && matchesFilters;
      });

      const searchTime = Date.now() - startTime;
      
      setSearchResults(results);
      setSearchStats({
        totalResults: results.length,
        searchTime,
        lastSearch: new Date().toISOString(),
      });

      // Add to search history if query is not empty
      if (query.trim()) {
        // Note: addToSearchHistory is defined later, so we'll handle this differently
        const trimmedQuery = query.trim();
        if (trimmedQuery) {
          const newHistory = [
            trimmedQuery,
            ...searchHistory.filter(item => item !== trimmedQuery),
          ].slice(0, 20);
          
          setSearchHistory(newHistory);
          setRecentSearches(newHistory.slice(0, 5));
        }
      }
    } catch (error) {
      console.error('Search error:', error);
      setSearchResults([]);
      setSearchStats({
        totalResults: 0,
        searchTime: 0,
        lastSearch: null,
      });
    } finally {
      setIsSearching(false);
    }
  }, [items, searchFields, searchFilters]);

  // Add search query to history
  const addToSearchHistory = useCallback(async (query) => {
    const trimmedQuery = query.trim();
    if (!trimmedQuery) return;

    const newHistory = [
      trimmedQuery,
      ...searchHistory.filter(item => item !== trimmedQuery),
    ].slice(0, 20); // Keep last 20 searches

    setSearchHistory(newHistory);
    setRecentSearches(newHistory.slice(0, 5));
    
    // Save to storage
    await saveSearchHistory(newHistory);
  }, [searchHistory, saveSearchHistory]);

  // Clear search history
  const clearSearchHistory = useCallback(async () => {
    setSearchHistory([]);
    setRecentSearches([]);
    await saveSearchHistory([]);
  }, [saveSearchHistory]);

  // Remove specific search from history
  const removeFromSearchHistory = useCallback(async (query) => {
    const newHistory = searchHistory.filter(item => item !== query);
    setSearchHistory(newHistory);
    setRecentSearches(newHistory.slice(0, 5));
    await saveSearchHistory(newHistory);
  }, [searchHistory, saveSearchHistory]);

  // Set search query and trigger search
  const search = useCallback((query) => {
    setSearchQuery(query);
    debouncedSearch(query);
  }, [debouncedSearch]);

  // Clear search
  const clearSearch = useCallback(() => {
    setSearchQuery('');
    setSearchResults([]);
    setSearchStats({
      totalResults: 0,
      searchTime: 0,
      lastSearch: null,
    });
  }, []);

  // Update search filters
  const updateFilters = useCallback((newFilters) => {
    setSearchFilters(prev => ({ ...prev, ...newFilters }));
  }, []);

  // Clear all filters
  const clearFilters = useCallback(() => {
    setSearchFilters({});
  }, []);

  // Get filter options for specific field
  const getFilterOptions = useCallback((field) => {
    const values = new Set();
    items.forEach(item => {
      const value = item[field];
      if (value !== undefined && value !== null) {
        if (Array.isArray(value)) {
          value.forEach(v => values.add(v));
        } else {
          values.add(value);
        }
      }
    });
    return Array.from(values).sort();
  }, [items]);

  // Search suggestions based on current query
  const searchSuggestions = useMemo(() => {
    if (!searchQuery.trim()) return recentSearches;
    
    const query = searchQuery.toLowerCase();
    return searchHistory
      .filter(item => item.toLowerCase().includes(query))
      .slice(0, 5);
  }, [searchQuery, searchHistory, recentSearches]);

  // Highlight search terms in text
  const highlightSearchTerms = useCallback((text, query) => {
    if (!text || !query.trim()) return text;
    
    const regex = new RegExp(`(${query})`, 'gi');
    return text.replace(regex, '**$1**');
  }, []);

  // Advanced search with multiple criteria
  const advancedSearch = useCallback((criteria) => {
    const {
      query = '',
      filters = {},
      sortBy = null,
      sortOrder = 'asc',
      limit = null,
    } = criteria;

    // Apply search
    performSearch(query, items);

    // Apply additional filters
    let filteredResults = searchResults;
    
    Object.entries(filters).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        filteredResults = filteredResults.filter(item => {
          const itemValue = item[key];
          if (Array.isArray(value)) {
            return value.some(val => 
              Array.isArray(itemValue) 
                ? itemValue.includes(val)
                : itemValue === val
            );
          }
          return String(itemValue).toLowerCase().includes(String(value).toLowerCase());
        });
      }
    });

    // Sort results
    if (sortBy) {
      filteredResults.sort((a, b) => {
        const aVal = a[sortBy];
        const bVal = b[sortBy];
        
        if (aVal < bVal) return sortOrder === 'asc' ? -1 : 1;
        if (aVal > bVal) return sortOrder === 'asc' ? 1 : -1;
        return 0;
      });
    }

    // Apply limit
    if (limit) {
      filteredResults = filteredResults.slice(0, limit);
    }

    setSearchResults(filteredResults);
    setSearchStats({
      totalResults: filteredResults.length,
      searchTime: 0,
      lastSearch: new Date().toISOString(),
    });
  }, [searchResults, items, searchFields, performSearch]);

  // Export search results
  const exportSearchResults = useCallback((format = 'json') => {
    if (format === 'json') {
      return JSON.stringify(searchResults, null, 2);
    } else if (format === 'csv') {
      // Simple CSV export
      const headers = searchFields.join(',');
      const rows = searchResults.map(item => 
        searchFields.map(field => `"${item[field] || ''}"`).join(',')
      );
      return [headers, ...rows].join('\n');
    }
    return '';
  }, [searchResults, searchFields]);

  return {
    // Search state
    searchQuery,
    searchResults,
    isSearching,
    searchStats,
    searchHistory,
    recentSearches,
    searchFilters,
    searchSuggestions,
    
    // Search actions
    search,
    clearSearch,
    performSearch,
    advancedSearch,
    
    // History management
    addToSearchHistory,
    clearSearchHistory,
    removeFromSearchHistory,
    
    // Filter management
    updateFilters,
    clearFilters,
    getFilterOptions,
    
    // Utility functions
    highlightSearchTerms,
    exportSearchResults,
    
    // Search configuration
    searchFields,
  };
};
