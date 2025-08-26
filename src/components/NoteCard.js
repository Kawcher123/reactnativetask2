import { Ionicons } from '@expo/vector-icons';
import React, { memo } from 'react';
import {
    Alert,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

import { getRelativeTime } from '../utils/dateHelpers';

const NoteCard = memo(({
  note,
  onPress,
  onEdit,
  onDelete,
  onToggleFavorite,
  onTogglePin,
  onToggleArchive,
  onDuplicate,
  style,
  showActions = true,
  showTags = true,
  showTimestamp = true,
  showStats = true,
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

  const handleDelete = () => {
    Alert.alert(
      'Delete Note',
      'Are you sure you want to delete this note? This action cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: () => onDelete?.(note.id) },
      ]
    );
  };

  const handleDuplicate = () => {
    Alert.alert(
      'Duplicate Note',
      'Create a copy of this note?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Duplicate', onPress: () => onDuplicate?.(note.id) },
      ]
    );
  };

  const getContentPreview = (content, maxLength = 100) => {
    if (!content) return '';
    const cleanContent = content.replace(/\n/g, ' ').trim();
    return cleanContent.length > maxLength
      ? cleanContent.substring(0, maxLength) + '...'
      : cleanContent;
  };

  const getWordCount = (text) => {
    if (!text) return 0;
    return text.trim().split(/\s+/).filter(word => word.length > 0).length;
  };

  const getCharacterCount = (text) => {
    if (!text) return 0;
    return text.length;
  };

  const styles = StyleSheet.create({
    container: {
      backgroundColor: colors.surface,
      borderRadius: borderRadius.lg,
      padding: spacing.md,
      marginVertical: spacing.xs,
      marginHorizontal: spacing.md,
      ...shadows.small,
      borderLeftWidth: 4,
      borderLeftColor: note.color || colors.primary,
    },
    header: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      justifyContent: 'space-between',
      marginBottom: spacing.sm,
    },
    titleContainer: {
      flex: 1,
      marginRight: spacing.sm,
    },
    title: {
      fontSize: typography.h5,
      fontWeight: typography.fontWeight.semibold,
      color: colors.text,
      marginBottom: spacing.xs,
    },
    content: {
      fontSize: typography.body,
      color: colors.textSecondary,
      lineHeight: typography.lineHeight.body,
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
    },
    tagText: {
      fontSize: typography.caption,
      color: colors.textSecondary,
      fontWeight: typography.fontWeight.medium,
    },
    footer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginTop: spacing.sm,
      paddingTop: spacing.sm,
      
    },
    statsContainer: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    stat: {
      fontSize: typography.caption,
      color: colors.textTertiary,
      marginRight: spacing.md,
    },
    timestamp: {
      fontSize: typography.caption,
      color: colors.textTertiary,
    },
    actionsContainer: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    actionButton: {
      padding: spacing.xs,
      marginLeft: spacing.xs,
      borderRadius: borderRadius.sm,
    },
    actionButtonActive: {
      backgroundColor: colors.primary + '20',
    },
    actionIcon: {
      fontSize: 18,
      color: colors.textSecondary,
    },
    actionIconActive: {
      color: colors.primary,
    },
    pinnedIndicator: {
      position: 'absolute',
      top: spacing.xs,
      right: spacing.xs,
      backgroundColor: colors.accent,
      borderRadius: borderRadius.round,
      padding: spacing.xs,
    },
    favoriteIndicator: {
      position: 'absolute',
      top: spacing.xs,
      left: spacing.xs,
      backgroundColor: colors.error,
      borderRadius: borderRadius.round,
      padding: spacing.xs,
    },
  });

  return (
    <TouchableOpacity
      style={[styles.container, style]}
      onPress={() => onPress?.(note)}
      activeOpacity={0.7}
    >
      {/* Pinned indicator */}
      {note.isPinned && (
        <View style={styles.pinnedIndicator}>
          <Ionicons name="pin" size={12} color="white" />
        </View>
      )}

      {/* Favorite indicator */}
      {note.isFavorite && (
        <View style={styles.favoriteIndicator}>
          <Ionicons name="heart" size={12} color="white" />
        </View>
      )}

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.titleContainer}>
          <Text style={styles.title} numberOfLines={2}>
            {note.title || 'Untitled Note'}
          </Text>
        </View>
      </View>

      {/* Content */}
      <Text style={styles.content} numberOfLines={3}>
        {getContentPreview(note.content)}
      </Text>

      {/* Tags */}
      {showTags && note.tags && note.tags.length > 0 && (
        <View style={styles.tagsContainer}>
          {note.tags.slice(0, 3).map((tag, index) => (
            <View key={index} style={styles.tag}>
              <Text style={styles.tagText}>#{tag}</Text>
            </View>
          ))}
          {note.tags.length > 3 && (
            <View style={styles.tag}>
              <Text style={styles.tagText}>+{note.tags.length - 3}</Text>
            </View>
          )}
        </View>
      )}

      {/* Footer */}
      <View style={styles.footer}>
        <View style={styles.statsContainer}>
          {showStats && (
            <>
              <Text style={styles.stat}>
                {getWordCount(note.content)} words
              </Text>
              <Text style={styles.stat}>
                {getCharacterCount(note.content)} chars
              </Text>
            </>
          )}
          {showTimestamp && (
            <Text style={styles.timestamp}>
              {getRelativeTime(note.updatedAt)}
            </Text>
          )}
        </View>

        {/* Action buttons */}
        {showActions && (
          <View style={styles.actionsContainer}>
            <TouchableOpacity
              style={[
                styles.actionButton,
                note.isFavorite && styles.actionButtonActive,
              ]}
              onPress={() => onToggleFavorite?.(note.id)}
            >
              <Ionicons
                name={note.isFavorite ? 'heart' : 'heart-outline'}
                size={18}
                style={[
                  styles.actionIcon,
                  note.isFavorite && styles.actionIconActive,
                ]}
              />
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.actionButton,
                note.isPinned && styles.actionButtonActive,
              ]}
              onPress={() => onTogglePin?.(note.id)}
            >
              <Ionicons
                name={note.isPinned ? 'pin' : 'pin-outline'}
                size={18}
                style={[
                  styles.actionIcon,
                  note.isPinned && styles.actionIconActive,
                ]}
              />
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.actionButton}
              onPress={() => onEdit?.(note)}
            >
              <Ionicons name="create-outline" size={18} style={styles.actionIcon} />
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.actionButton}
              onPress={handleDuplicate}
            >
              <Ionicons name="copy-outline" size={18} style={styles.actionIcon} />
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.actionButton}
              onPress={() => onToggleArchive?.(note.id)}
            >
              <Ionicons
                name={note.isArchived ? 'archive' : 'archive-outline'}
                size={18}
                style={styles.actionIcon}
              />
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.actionButton}
              onPress={handleDelete}
            >
              <Ionicons name="trash-outline" size={18} style={styles.actionIcon} />
            </TouchableOpacity>
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
});

NoteCard.displayName = 'NoteCard';

export default NoteCard;
