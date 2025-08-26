import { Ionicons } from '@expo/vector-icons';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
    Alert,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

import { formatDate } from '../utils/dateHelpers';

const NoteEditor = ({
  note = null,
  onSave,
  onCancel,
  onDelete,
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
  
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [tags, setTags] = useState([]);
  const [newTag, setNewTag] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [hasChanges, setHasChanges] = useState(false);
  
  const titleInputRef = useRef(null);
  const contentInputRef = useRef(null);
  const tagInputRef = useRef(null);

  // Initialize with note data if editing
  useEffect(() => {
    if (note) {
      setTitle(note.title || '');
      setContent(note.content || '');
      setTags(note.tags || []);
      setIsEditing(true);
      setHasChanges(false);
    } else {
      setTitle('');
      setContent('');
      setTags([]);
      setIsEditing(false);
      setHasChanges(false);
    }
  }, [note]);

  // Check for changes
  useEffect(() => {
    if (note) {
      const titleChanged = title !== note.title;
      const contentChanged = content !== note.content;
      const tagsChanged = JSON.stringify(tags.sort()) !== JSON.stringify((note.tags || []).sort());
      
      setHasChanges(titleChanged || contentChanged || tagsChanged);
    } else {
      setHasChanges(title.trim() !== '' || content.trim() !== '' || tags.length > 0);
    }
  }, [title, content, tags, note]);

  // Focus title input when creating new note
  useEffect(() => {
    if (!note && !isEditing) {
      setTimeout(() => {
        titleInputRef.current?.focus();
      }, 100);
    }
  }, [note, isEditing]);

  const handleSave = useCallback(async () => {
    if (!title.trim() && !content.trim()) {
      Alert.alert('Empty Note', 'Please add some content before saving.');
      return;
    }

    try {
      const noteData = {
        title: title.trim(),
        content: content.trim(),
        tags: tags.filter(tag => tag.trim()),
        color: note?.color || null,
        isFavorite: note?.isFavorite || false,
        isPinned: note?.isPinned || false,
        isArchived: note?.isArchived || false,
      };

      await onSave?.(noteData, note?.id);
      
      // Reset form after successful save
      if (!note) {
        setTitle('');
        setContent('');
        setTags([]);
        setHasChanges(false);
        titleInputRef.current?.focus();
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to save note. Please try again.');
      console.error('Save error:', error);
    }
  }, [title, content, tags, note, onSave]);

  const handleCancel = useCallback(() => {
    if (hasChanges) {
      Alert.alert(
        'Discard Changes',
        'You have unsaved changes. Are you sure you want to discard them?',
        [
          { text: 'Keep Editing', style: 'cancel' },
          { text: 'Discard', style: 'destructive', onPress: onCancel },
        ]
      );
    } else {
      onCancel?.();
    }
  }, [hasChanges, onCancel]);

  const handleDelete = useCallback(() => {
    if (note) {
      Alert.alert(
        'Delete Note',
        'Are you sure you want to delete this note? This action cannot be undone.',
        [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Delete', style: 'destructive', onPress: () => onDelete?.(note.id) },
        ]
      );
    }
  }, [note, onDelete]);

  const addTag = useCallback((tagText) => {
    const trimmedTag = tagText.trim();
    if (trimmedTag && !tags.includes(trimmedTag)) {
      setTags([...tags, trimmedTag]);
      setNewTag('');
      setHasChanges(true);
    }
  }, [tags]);

  const removeTag = useCallback((tagToRemove) => {
    setTags(tags.filter(tag => tag !== tagToRemove));
    setHasChanges(true);
  }, [tags]);

  const handleTagInputSubmit = useCallback(() => {
    if (newTag.trim()) {
      addTag(newTag);
    }
  }, [newTag, addTag]);

  const getWordCount = (text) => {
    if (!text) return 0;
    return text.trim().split(/\s+/).filter(word => word.length > 0).length;
  };

  const getCharacterCount = (text) => {
    if (!text) return text.length;
    return text.length;
  };

  const getLineCount = (text) => {
    if (!text) return 0;
    return text.split('\n').length;
  };

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.sm,
      
      backgroundColor: colors.surface,
    },
    headerTitle: {
      fontSize: typography.h6,
      fontWeight: typography.fontWeight.medium,
      color: colors.text,
    },
    headerActions: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    headerButton: {
      padding: spacing.xs,
      marginLeft: spacing.xs,
      borderRadius: borderRadius.sm,
    },
    headerButtonText: {
      fontSize: typography.bodySmall,
      fontWeight: typography.fontWeight.medium,
    },
    saveButton: {
      backgroundColor: colors.primary,
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.xs,
      borderRadius: borderRadius.md,
    },
    saveButtonText: {
      color: colors.textInverse,
      fontSize: typography.bodySmall,
      fontWeight: typography.fontWeight.medium,
    },
    saveButtonDisabled: {
      backgroundColor: colors.gray300,
      opacity: 0.6,
    },
    content: {
      flex: 1,
      padding: spacing.md,
    },
    titleInput: {
      fontSize: typography.h4,
      fontWeight: typography.fontWeight.semibold,
      color: colors.text,
      backgroundColor: colors.surface,
      borderRadius: borderRadius.md,
      padding: spacing.md,
      marginBottom: spacing.md,
      borderWidth: 1,
      borderColor: colors.border,
      minHeight: 60,
    },
    contentInput: {
      fontSize: typography.body,
      color: colors.text,
      backgroundColor: colors.surface,
      borderRadius: borderRadius.md,
      padding: spacing.md,
      borderWidth: 1,
      borderColor: colors.border,
      flex: 1,
      textAlignVertical: 'top',
      lineHeight: typography.lineHeight.body,
    },
    tagsSection: {
      marginTop: spacing.md,
    },
    tagsSectionTitle: {
      fontSize: typography.bodySmall,
      fontWeight: typography.fontWeight.medium,
      color: colors.textSecondary,
      marginBottom: spacing.sm,
    },
    tagsContainer: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      marginBottom: spacing.sm,
    },
    tag: {
      backgroundColor: colors.surfaceVariant,
      borderRadius: borderRadius.round,
      paddingHorizontal: spacing.sm,
      paddingVertical: spacing.xs,
      marginRight: spacing.xs,
      marginBottom: spacing.xs,
      flexDirection: 'row',
      alignItems: 'center',
    },
    tagText: {
      fontSize: typography.caption,
      color: colors.textSecondary,
      fontWeight: typography.fontWeight.medium,
      marginRight: spacing.xs,
    },
    removeTagButton: {
      padding: spacing.xs,
    },
    tagInputContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.surface,
      borderRadius: borderRadius.md,
      borderWidth: 1,
      borderColor: colors.border,
      paddingHorizontal: spacing.sm,
    },
    tagInput: {
      flex: 1,
      fontSize: typography.bodySmall,
      color: colors.text,
      paddingVertical: spacing.sm,
    },
    addTagButton: {
      padding: spacing.sm,
      backgroundColor: colors.primary,
      borderRadius: borderRadius.sm,
      marginLeft: spacing.xs,
    },
    addTagButtonText: {
      color: colors.textInverse,
      fontSize: typography.caption,
      fontWeight: typography.fontWeight.medium,
    },
    statsContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.sm,
      backgroundColor: colors.surfaceVariant,
      borderRadius: borderRadius.md,
      marginTop: spacing.md,
    },
    stat: {
      fontSize: typography.caption,
      color: colors.textSecondary,
      textAlign: 'center',
    },
    statValue: {
      fontSize: typography.bodySmall,
      fontWeight: typography.fontWeight.medium,
      color: colors.text,
    },
    footer: {
      padding: spacing.md,
      
      backgroundColor: colors.surface,
    },
    footerText: {
      fontSize: typography.caption,
      color: colors.textTertiary,
      textAlign: 'center',
    },
  });

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>
          {isEditing ? 'Edit Note' : 'New Note'}
        </Text>
        <View style={styles.headerActions}>
          <TouchableOpacity
            style={styles.headerButton}
            onPress={handleCancel}
          >
            <Text style={[styles.headerButtonText, { color: colors.textSecondary }]}>
              Cancel
            </Text>
          </TouchableOpacity>
          
          {isEditing && (
            <TouchableOpacity
              style={styles.headerButton}
              onPress={handleDelete}
            >
              <Ionicons name="trash-outline" size={20} color={colors.error} />
            </TouchableOpacity>
          )}
          
          <TouchableOpacity
            style={[
              styles.saveButton,
              !hasChanges && styles.saveButtonDisabled,
            ]}
            onPress={handleSave}
            disabled={!hasChanges}
          >
            <Text style={styles.saveButtonText}>
              {isEditing ? 'Update' : 'Save'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Content */}
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Title Input */}
        <TextInput
          ref={titleInputRef}
          style={styles.titleInput}
          placeholder="Note title..."
          placeholderTextColor={colors.textTertiary}
          value={title}
          onChangeText={setTitle}
          multiline
          maxLength={200}
        />

        {/* Content Input */}
        <TextInput
          ref={contentInputRef}
          style={styles.contentInput}
          placeholder="Start writing your note..."
          placeholderTextColor={colors.textTertiary}
          value={content}
          onChangeText={setContent}
          multiline
          textAlignVertical="top"
          maxLength={10000}
        />

        {/* Tags Section */}
        <View style={styles.tagsSection}>
          <Text style={styles.tagsSectionTitle}>Tags</Text>
          
          {/* Existing Tags */}
          {tags.length > 0 && (
            <View style={styles.tagsContainer}>
              {tags.map((tag, index) => (
                <View key={index} style={styles.tag}>
                  <Text style={styles.tagText}>#{tag}</Text>
                  <TouchableOpacity
                    style={styles.removeTagButton}
                    onPress={() => removeTag(tag)}
                  >
                    <Ionicons name="close-circle" size={16} color={colors.textTertiary} />
                  </TouchableOpacity>
                </View>
              ))}
            </View>
          )}
          
          {/* Add New Tag */}
          <View style={styles.tagInputContainer}>
            <TextInput
              ref={tagInputRef}
              style={styles.tagInput}
              placeholder="Add a tag..."
              placeholderTextColor={colors.textTertiary}
              value={newTag}
              onChangeText={setNewTag}
              onSubmitEditing={handleTagInputSubmit}
              returnKeyType="done"
              maxLength={20}
            />
            <TouchableOpacity
              style={styles.addTagButton}
              onPress={handleTagInputSubmit}
              disabled={!newTag.trim()}
            >
              <Text style={styles.addTagButtonText}>Add</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Statistics */}
        <View style={styles.statsContainer}>
          <View>
            <Text style={styles.stat}>Words</Text>
            <Text style={styles.statValue}>{getWordCount(content)}</Text>
          </View>
          <View>
            <Text style={styles.stat}>Characters</Text>
            <Text style={styles.statValue}>{getCharacterCount(content)}</Text>
          </View>
          <View>
            <Text style={styles.stat}>Lines</Text>
            <Text style={styles.statValue}>{getLineCount(content)}</Text>
          </View>
        </View>
      </ScrollView>

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>
          {isEditing && note?.updatedAt
            ? `Last modified: ${formatDate(note.updatedAt)}`
            : 'Start typing to create your note'}
        </Text>
      </View>
    </KeyboardAvoidingView>
  );
};

export default NoteEditor;
