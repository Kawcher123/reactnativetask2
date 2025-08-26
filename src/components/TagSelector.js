import { Ionicons } from '@expo/vector-icons';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';


const TagSelector = ({
  selectedTags = [],
  availableTags = [],
  onTagsChange,
  onAddNewTag,
  placeholder = 'Add tags...',
  maxTags = 10,
  allowNewTags = true,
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
  
  const [inputValue, setInputValue] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const [showTagSuggestions, setShowTagSuggestions] = useState(false);
  
  const inputRef = useRef(null);

  // Filter available tags based on input
  const filteredTags = availableTags.filter(tag => 
    tag.toLowerCase().includes(inputValue.toLowerCase()) &&
    !selectedTags.includes(tag)
  );

  // Show suggestions when input is focused and has value
  useEffect(() => {
    setShowTagSuggestions(isFocused && inputValue.length > 0 && showSuggestions);
  }, [isFocused, inputValue, showSuggestions]);

  const handleInputFocus = useCallback(() => {
    setIsFocused(true);
  }, []);

  const handleInputBlur = useCallback(() => {
    // Delay hiding suggestions to allow for touch events
    setTimeout(() => {
      if (!inputRef.current?.isFocused()) {
        setIsFocused(false);
        setShowTagSuggestions(false);
      }
    }, 150);
  }, []);

  const handleInputChange = useCallback((text) => {
    setInputValue(text);
  }, []);

  const handleAddTag = useCallback((tag) => {
    const trimmedTag = tag.trim();
    if (trimmedTag && !selectedTags.includes(trimmedTag) && selectedTags.length < maxTags) {
      const newTags = [...selectedTags, trimmedTag];
      onTagsChange?.(newTags);
      setInputValue('');
      setShowTagSuggestions(false);
      inputRef.current?.blur();
    }
  }, [selectedTags, maxTags, onTagsChange]);

  const handleRemoveTag = useCallback((tagToRemove) => {
    const newTags = selectedTags.filter(tag => tag !== tagToRemove);
    onTagsChange?.(newTags);
  }, [selectedTags, onTagsChange]);

  const handleInputSubmit = useCallback(() => {
    if (inputValue.trim()) {
      handleAddTag(inputValue);
    }
  }, [inputValue, handleAddTag]);

  const handleSuggestionPress = useCallback((tag) => {
    handleAddTag(tag);
  }, [handleAddTag]);

  const handleCreateNewTag = useCallback(() => {
    if (inputValue.trim() && allowNewTags) {
      handleAddTag(inputValue);
      onAddNewTag?.(inputValue.trim());
    }
  }, [inputValue, allowNewTags, handleAddTag, onAddNewTag]);

  const canAddNewTag = allowNewTags && 
    inputValue.trim() && 
    !availableTags.includes(inputValue.trim()) && 
    !selectedTags.includes(inputValue.trim()) &&
    selectedTags.length < maxTags;

  const styles = StyleSheet.create({
    container: {
      backgroundColor: colors.surface,
      borderRadius: borderRadius.md,
      borderWidth: 1,
      borderColor: colors.border,
      ...shadows.small,
    },
    selectedTagsContainer: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      padding: spacing.sm,
      minHeight: 44,
      alignItems: 'center',
    },
    tag: {
      backgroundColor: colors.primary + '20',
      borderRadius: borderRadius.round,
      paddingHorizontal: spacing.sm,
      paddingVertical: spacing.xs,
      marginRight: spacing.xs,
      marginBottom: spacing.xs,
      flexDirection: 'row',
      alignItems: 'center',
      maxWidth: '80%',
    },
    tagText: {
      fontSize: typography.bodySmall,
      color: colors.primary,
      fontWeight: typography.fontWeight.medium,
      marginRight: spacing.xs,
      flexShrink: 1,
    },
    removeTagButton: {
      padding: spacing.xs,
    },
    removeTagIcon: {
      color: colors.primary,
    },
    inputContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: spacing.sm,
      paddingBottom: spacing.sm,
    },
    input: {
      flex: 1,
      fontSize: typography.body,
      color: colors.text,
      paddingVertical: spacing.xs,
      minHeight: 20,
    },
    addButton: {
      paddingHorizontal: spacing.sm,
      paddingVertical: spacing.xs,
      backgroundColor: colors.primary,
      borderRadius: borderRadius.sm,
      marginLeft: spacing.xs,
    },
    addButtonText: {
      color: colors.textInverse,
      fontSize: typography.caption,
      fontWeight: typography.fontWeight.medium,
    },
    addButtonDisabled: {
      backgroundColor: colors.gray300,
      opacity: 0.6,
    },
    suggestionsContainer: {
      maxHeight: 200,
      
      backgroundColor: colors.surfaceVariant,
    },
    suggestionItem: {
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.sm,
      
      flexDirection: 'row',
      alignItems: 'center',
    },
    suggestionText: {
      fontSize: typography.body,
      color: colors.text,
      flex: 1,
    },
    suggestionIcon: {
      marginRight: spacing.sm,
      color: colors.textSecondary,
    },
    newTagSuggestion: {
      backgroundColor: colors.primary + '20',
    },
    newTagText: {
      color: colors.primary,
      fontWeight: typography.fontWeight.medium,
    },
    newTagIcon: {
      color: colors.primary,
    },
    emptyState: {
      padding: spacing.md,
      alignItems: 'center',
    },
    emptyStateText: {
      fontSize: typography.bodySmall,
      color: colors.textSecondary,
      textAlign: 'center',
    },
    maxTagsWarning: {
      paddingHorizontal: spacing.md,
      paddingBottom: spacing.sm,
    },
    maxTagsWarningText: {
      fontSize: typography.caption,
      color: colors.warning,
      textAlign: 'center',
    },
  });

  return (
    <View style={[styles.container, style]}>
      {/* Selected Tags */}
      {selectedTags.length > 0 && (
        <View style={styles.selectedTagsContainer}>
          {selectedTags.map((tag, index) => (
            <View key={index} style={styles.tag}>
              <Text style={styles.tagText} numberOfLines={1}>
                #{tag}
              </Text>
              <TouchableOpacity
                style={styles.removeTagButton}
                onPress={() => handleRemoveTag(tag)}
              >
                <Ionicons 
                  name="close-circle" 
                  size={16} 
                  style={styles.removeTagIcon} 
                />
              </TouchableOpacity>
            </View>
          ))}
        </View>
      )}

      {/* Input and Add Button */}
      {selectedTags.length < maxTags && (
        <View style={styles.inputContainer}>
          <TextInput
            ref={inputRef}
            style={styles.input}
            placeholder={placeholder}
            placeholderTextColor={colors.textTertiary}
            value={inputValue}
            onChangeText={handleInputChange}
            onFocus={handleInputFocus}
            onBlur={handleInputBlur}
            onSubmitEditing={handleInputSubmit}
            returnKeyType="done"
            autoCapitalize="none"
            autoCorrect={false}
            maxLength={20}
          />
          
          {canAddNewTag && (
            <TouchableOpacity
              style={styles.addButton}
              onPress={handleCreateNewTag}
            >
              <Text style={styles.addButtonText}>Add</Text>
            </TouchableOpacity>
          )}
        </View>
      )}

      {/* Max Tags Warning */}
      {selectedTags.length >= maxTags && (
        <View style={styles.maxTagsWarning}>
          <Text style={styles.maxTagsWarningText}>
            Maximum {maxTags} tags reached
          </Text>
        </View>
      )}

      {/* Tag Suggestions */}
      {showTagSuggestions && (
        <View style={styles.suggestionsContainer}>
          <ScrollView keyboardShouldPersistTaps="handled">
            {/* Available Tags */}
            {filteredTags.map((tag, index) => (
              <TouchableOpacity
                key={`existing-${index}`}
                style={styles.suggestionItem}
                onPress={() => handleSuggestionPress(tag)}
              >
                <Ionicons 
                  name="pricetag-outline" 
                  size={16} 
                  style={styles.suggestionIcon} 
                />
                <Text style={styles.suggestionText}>#{tag}</Text>
              </TouchableOpacity>
            ))}
            
            {/* New Tag Option */}
            {canAddNewTag && (
              <TouchableOpacity
                style={[styles.suggestionItem, styles.newTagSuggestion]}
                onPress={handleCreateNewTag}
              >
                <Ionicons 
                  name="add-circle-outline" 
                  size={16} 
                  style={styles.newTagIcon} 
                />
                <Text style={[styles.suggestionText, styles.newTagText]}>
                  Create &quot;#{inputValue.trim()}&quot;
                </Text>
              </TouchableOpacity>
            )}
            
            {/* No Suggestions */}
            {filteredTags.length === 0 && !canAddNewTag && (
              <View style={styles.emptyState}>
                <Text style={styles.emptyStateText}>
                  No matching tags found
                </Text>
              </View>
            )}
          </ScrollView>
        </View>
      )}
    </View>
  );
};

export default TagSelector;
