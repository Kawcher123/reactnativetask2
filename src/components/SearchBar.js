import { Ionicons } from '@expo/vector-icons';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
    Animated,
    Keyboard,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';


const SearchBar = ({
  value = '',
  onChangeText,
  onSearch,
  onClear,
  placeholder = 'Search notes...',
  suggestions = [],
  filters = {},
  onFilterChange,
  showFilters = true,
  showSuggestions = true,
  style,
}) => {
  // Default theme values (no theme switching)
  const colors = {
    primary: '#007AFF',
    secondary: '#5856D6',
    surface: '#FFFFFF',
    surfaceVariant: '#F2F2F7',
    text: '#000000',
    textSecondary: '#8E8E93',
    textTertiary: '#C7C7CC',
    textInverse: '#FFFFFF',
    borderLight: '#E5E5EA',
    background: '#F2F2F7',
    error: '#FF3B30',
    success: '#34C759',
    warning: '#FF9500',
  };
  
  const spacing = {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
  };
  
  const typography = {
    h1: 32,
    h2: 28,
    h3: 24,
    h4: 20,
    h5: 18,
    h6: 16,
    body: 16,
    bodySmall: 14,
    caption: 12,
    fontWeight: {
      regular: '400',
      medium: '500',
      semibold: '600',
      bold: '700',
    },
    lineHeight: {
      h1: 40,
      h2: 36,
      h3: 32,
      h4: 28,
      h5: 24,
      h6: 20,
      body: 24,
      bodySmall: 20,
      caption: 16,
    },
  };
  
  const borderRadius = {
    xs: 4,
    sm: 8,
    md: 12,
    lg: 16,
    xl: 20,
    round: 50,
  };
  
  const shadows = {
    small: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.1,
      shadowRadius: 2,
      elevation: 2,
    },
    medium: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.15,
      shadowRadius: 4,
      elevation: 4,
    },
    large: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.2,
      shadowRadius: 8,
      elevation: 8,
    },
  };
  
  const [isFocused, setIsFocused] = useState(false);
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);
  const [localValue, setLocalValue] = useState(value);
  
  const inputRef = useRef(null);
  const animatedValue = useRef(new Animated.Value(0)).current;

  // Update local value when prop changes
  useEffect(() => {
    setLocalValue(value);
  }, [value]);

  // Animate focus state
  useEffect(() => {
    Animated.timing(animatedValue, {
      toValue: isFocused ? 1 : 0,
      duration: 200,
      useNativeDriver: false,
    }).start();
  }, [isFocused, animatedValue]);

  const handleFocus = useCallback(() => {
    setIsFocused(true);
  }, []);

  const handleBlur = useCallback(() => {
    setIsFocused(false);
    // Delay hiding suggestions to allow for touch events
    setTimeout(() => {
      if (!inputRef.current?.isFocused()) {
        setIsFocused(false);
      }
    }, 150);
  }, []);

  const handleTextChange = useCallback((text) => {
    setLocalValue(text);
    onChangeText?.(text);
  }, [onChangeText]);

  const handleSearch = useCallback(() => {
    onSearch?.(localValue);
    Keyboard.dismiss();
  }, [localValue, onSearch]);

  const handleClear = useCallback(() => {
    setLocalValue('');
    onChangeText?.('');
    onClear?.();
    inputRef.current?.focus();
  }, [onChangeText, onClear]);

  const handleSuggestionPress = useCallback((suggestion) => {
    setLocalValue(suggestion);
    onChangeText?.(suggestion);
    onSearch?.(suggestion);
    Keyboard.dismiss();
  }, [onChangeText, onSearch]);

  const handleFilterChange = useCallback((filterKey, filterValue) => {
    onFilterChange?.({ ...filters, [filterKey]: filterValue });
  }, [filters, onFilterChange]);

  const clearFilters = useCallback(() => {
    onFilterChange?.({});
  }, [onFilterChange]);

  const styles = StyleSheet.create({
    container: {
      backgroundColor: colors.surface,
      borderRadius: borderRadius.lg,
      marginHorizontal: spacing.md,
      marginVertical: spacing.sm,
      ...shadows.small,
    },
    searchContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.sm,
    },
    searchIcon: {
      marginRight: spacing.sm,
      color: colors.textSecondary,
    },
    input: {
      flex: 1,
      fontSize: typography.body,
      color: colors.text,
      paddingVertical: spacing.xs,
    },
    clearButton: {
      padding: spacing.xs,
      marginLeft: spacing.xs,
    },
    clearIcon: {
      color: colors.textSecondary,
    },
    filterButton: {
      padding: spacing.xs,
      marginLeft: spacing.xs,
      borderRadius: borderRadius.sm,
      backgroundColor: showAdvancedFilters ? colors.primary + '20' : 'transparent',
    },
    filterIcon: {
      color: showAdvancedFilters ? colors.primary : colors.textSecondary,
    },
    suggestionsContainer: {
      maxHeight: 200,
    },
    suggestionItem: {
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.sm,
      
    },
    suggestionText: {
      fontSize: typography.body,
      color: colors.text,
    },
    suggestionSubtext: {
      fontSize: typography.caption,
      color: colors.textSecondary,
      marginTop: spacing.xs,
    },
    filtersContainer: {
      padding: spacing.md,
      backgroundColor: colors.surfaceVariant,
    },
    filterSection: {
      marginBottom: spacing.md,
    },
    filterSectionTitle: {
      fontSize: typography.bodySmall,
      fontWeight: typography.fontWeight.medium,
      color: colors.textSecondary,
      marginBottom: spacing.sm,
    },
    filterRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: spacing.sm,
    },
    filterLabel: {
      fontSize: typography.bodySmall,
      color: colors.text,
      flex: 1,
    },
    filterToggle: {
      paddingHorizontal: spacing.sm,
      paddingVertical: spacing.xs,
      borderRadius: borderRadius.sm,
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.border,
    },
    filterToggleActive: {
      backgroundColor: colors.primary,
      borderColor: colors.primary,
    },
    filterToggleText: {
      fontSize: typography.caption,
      color: colors.text,
    },
    filterToggleTextActive: {
      color: colors.textInverse,
    },
    clearFiltersButton: {
      alignSelf: 'center',
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.sm,
      backgroundColor: colors.error + '20',
      borderRadius: borderRadius.md,
      marginTop: spacing.sm,
    },
    clearFiltersText: {
      fontSize: typography.bodySmall,
      color: colors.error,
      fontWeight: typography.fontWeight.medium,
    },
    noResults: {
      padding: spacing.md,
      alignItems: 'center',
    },
    noResultsText: {
      fontSize: typography.bodySmall,
      color: colors.textSecondary,
      textAlign: 'center',
    },
  });



  const hasActiveFilters = Object.values(filters).some(value => 
    value !== undefined && value !== null && value !== '' && 
    (Array.isArray(value) ? value.length > 0 : true)
  );

  return (
    <View style={[styles.container, style]}>
      {/* Search Input */}
      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} style={styles.searchIcon} />
        
        <TextInput
          ref={inputRef}
          style={styles.input}
          placeholder={placeholder}
          placeholderTextColor={colors.textTertiary}
          value={localValue}
          onChangeText={handleTextChange}
          onFocus={handleFocus}
          onBlur={handleBlur}
          onSubmitEditing={handleSearch}
          returnKeyType="search"
          autoCapitalize="none"
          autoCorrect={false}
        />
        
        {localValue.length > 0 && (
          <TouchableOpacity style={styles.clearButton} onPress={handleClear}>
            <Ionicons name="close-circle" size={20} style={styles.clearIcon} />
          </TouchableOpacity>
        )}
        
        {showFilters && (
          <TouchableOpacity
            style={styles.filterButton}
            onPress={() => setShowAdvancedFilters(!showAdvancedFilters)}
          >
            <Ionicons 
              name={showAdvancedFilters ? "options" : "options-outline"} 
              size={20} 
              style={styles.filterIcon} 
            />
          </TouchableOpacity>
        )}
      </View>

      {/* Advanced Filters */}
      {showFilters && showAdvancedFilters && (
        <View style={styles.filtersContainer}>
          {/* Sort Options */}
          <View style={styles.filterSection}>
            <Text style={styles.filterSectionTitle}>Sort By</Text>
            <View style={styles.filterRow}>
              <Text style={styles.filterLabel}>Date</Text>
              <TouchableOpacity
                style={[
                  styles.filterToggle,
                  filters.sortBy === 'updatedAt' && styles.filterToggleActive,
                ]}
                onPress={() => handleFilterChange('sortBy', 'updatedAt')}
              >
                <Text style={[
                  styles.filterToggleText,
                  filters.sortBy === 'updatedAt' && styles.filterToggleTextActive,
                ]}>
                  {filters.sortOrder === 'desc' ? 'Newest' : 'Oldest'}
                </Text>
              </TouchableOpacity>
            </View>
            <View style={styles.filterRow}>
              <Text style={styles.filterLabel}>Title</Text>
              <TouchableOpacity
                style={[
                  styles.filterToggle,
                  filters.sortBy === 'title' && styles.filterToggleActive,
                ]}
                onPress={() => handleFilterChange('sortBy', 'title')}
              >
                <Text style={[
                  styles.filterToggleText,
                  filters.sortBy === 'title' && styles.filterToggleTextActive,
                ]}>
                  {filters.sortOrder === 'asc' ? 'A-Z' : 'Z-A'}
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Status Filters */}
          <View style={styles.filterSection}>
            <Text style={styles.filterSectionTitle}>Status</Text>
            <View style={styles.filterRow}>
              <Text style={styles.filterLabel}>Favorites Only</Text>
              <TouchableOpacity
                style={[
                  styles.filterToggle,
                  filters.showFavoritesOnly && styles.filterToggleActive,
                ]}
                onPress={() => handleFilterChange('showFavoritesOnly', !filters.showFavoritesOnly)}
              >
                <Text style={[
                  styles.filterToggleText,
                  filters.showFavoritesOnly && styles.filterToggleTextActive,
                ]}>
                  {filters.showFavoritesOnly ? 'Yes' : 'No'}
                </Text>
              </TouchableOpacity>
            </View>
            <View style={styles.filterRow}>
              <Text style={styles.filterLabel}>Pinned Only</Text>
              <TouchableOpacity
                style={[
                  styles.filterToggle,
                  filters.showPinnedOnly && styles.filterToggleActive,
                ]}
                onPress={() => handleFilterChange('showPinnedOnly', !filters.showPinnedOnly)}
              >
                <Text style={[
                  styles.filterToggleText,
                  filters.showPinnedOnly && styles.filterToggleTextActive,
                ]}>
                  {filters.showPinnedOnly ? 'Yes' : 'No'}
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Clear Filters */}
          {hasActiveFilters && (
            <TouchableOpacity style={styles.clearFiltersButton} onPress={clearFilters}>
              <Text style={styles.clearFiltersText}>Clear All Filters</Text>
            </TouchableOpacity>
          )}
        </View>
      )}

      {/* Search Suggestions */}
      {showSuggestions && isFocused && suggestions.length > 0 && (
        <ScrollView style={styles.suggestionsContainer} keyboardShouldPersistTaps="handled">
          {suggestions.map((suggestion, index) => (
            <TouchableOpacity
              key={index}
              style={styles.suggestionItem}
              onPress={() => handleSuggestionPress(suggestion)}
            >
              <Text style={styles.suggestionText}>{suggestion}</Text>
              <Text style={styles.suggestionSubtext}>Tap to search</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      )}

      {/* No Results Message */}
      {isFocused && localValue.length > 0 && suggestions.length === 0 && (
        <View style={styles.noResults}>
          <Text style={styles.noResultsText}>
            No recent searches found
          </Text>
        </View>
      )}
    </View>
  );
};

export default SearchBar;
