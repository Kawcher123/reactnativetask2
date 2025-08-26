import { Ionicons } from '@expo/vector-icons';
import React, { useCallback, useState } from 'react';
import {
    Alert,
    FlatList,
    RefreshControl,
    SafeAreaView,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import NoteCard from './components/NoteCard';
import NoteEditor from './components/NoteEditor';
import SearchBar from './components/SearchBar';
import TagSelector from './components/TagSelector';

import { useNotes } from './hooks/useNotes';
import { useSearch } from './hooks/useSearch';

import { formatDate } from './utils/dateHelpers';
import { backupStorage } from './utils/storage';

const App = () => {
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
  
  // App state
  const [currentView, setCurrentView] = useState('notes'); // 'notes', 'editor', 'search'
  const [editingNote, setEditingNote] = useState(null);
  const [selectedTags, setSelectedTags] = useState([]);
  const [showArchived, setShowArchived] = useState(false);
  const [showFavorites, setShowFavorites] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const {
    notes,
    createNote,
    editNote,
    deleteNote,
    toggleFavorite,
    togglePin,
    toggleArchive,
    duplicateNote,
    clearFilters,
    noteStats,
    storageLoading,
  } = useNotes(showArchived, showFavorites, selectedTags);

  const {
    searchQuery,
    searchResults,
    searchSuggestions,
    search,
    clearSearch,
  } = useSearch(notes, ['title', 'content', 'tags']);

  // Handle note save
  const handleSaveNote = useCallback(async (noteData, noteId = null) => {
    try {
      let result;
      if (noteId) {
        result = await editNote(noteId, noteData);
        if (result) {
          // Note: Success alert removed for instant feedback
          setCurrentView('notes');
          setEditingNote(null);
        } else {
          Alert.alert('Error', 'Failed to update note. Please try again.');
        }
      } else {
        result = await createNote(noteData);
        if (result) {
          // Note: Success alert removed for instant feedback
          setCurrentView('notes');
          setEditingNote(null);
        } else {
          Alert.alert('Error', 'Failed to create note. Please try again.');
        }
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to save note. Please try again.');
      console.error('Save error:', error);
    }
  }, [createNote, editNote]);

  // Handle note deletion
  const handleDeleteNote = useCallback(async (noteId) => {
    try {
      const result = await deleteNote(noteId);
      if (result) {
        // Note: Success alert removed for instant feedback
        // The note disappears immediately from the UI
      } else {
        Alert.alert('Error', 'Failed to delete note. Please try again.');
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to delete note. Please try again.');
      console.error('Delete error:', error);
    }
  }, [deleteNote]);

  // Handle note editing
  const handleEditNote = useCallback((note) => {
    setEditingNote(note);
    setCurrentView('editor');
  }, []);

  // Handle note press
  const handleNotePress = useCallback((note) => {
    setEditingNote(note);
    setCurrentView('editor');
  }, []);

  // Handle search
  const handleSearch = useCallback((query) => {
    search(query);
    setCurrentView('search');
  }, [search]);

  // Handle tag filter change
  const handleTagFilterChange = useCallback((tags) => {
    setSelectedTags(tags);
  }, []);

  // Handle refresh
  const handleRefresh = useCallback(async () => {
    setRefreshing(true);
    try {
      // Refresh notes data
      await new Promise(resolve => setTimeout(resolve, 1000));
    } finally {
      setRefreshing(false);
    }
  }, []);

  // Handle backup
  const handleBackup = useCallback(async () => {
    try {
      const backup = await backupStorage.createBackup();
      Alert.alert(
        'Backup Created',
        `Backup created successfully!\nNotes: ${backup.notes.length}\nTags: ${backup.tags.length}\nTimestamp: ${formatDate(backup.timestamp)}`
      );
    } catch (error) {
      Alert.alert('Error', 'Failed to create backup. Please try again.');
      console.error('Backup error:', error);
    }
  }, []);

  // Handle restore
  const handleRestore = useCallback(async () => {
    Alert.alert(
      'Restore Backup',
      'This will replace all current data. Are you sure?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Restore', style: 'destructive', onPress: () => {
          // In a real app, you would show a file picker here
          Alert.alert('Info', 'Restore functionality would open a file picker in a real app.');
        }},
      ]
    );
  }, []);

  // Get display notes - useNotes hook already handles filtering
  const displayNotes = currentView === 'search' ? (searchQuery ? searchResults : notes) : notes;

  // Render note item
  const renderNoteItem = useCallback(({ item }) => (
    <NoteCard
      note={item}
      onPress={handleNotePress}
      onEdit={handleEditNote}
      onDelete={handleDeleteNote}
      onToggleFavorite={toggleFavorite}
      onTogglePin={togglePin}
      onToggleArchive={toggleArchive}
      onDuplicate={duplicateNote}
    />
  ), [handleNotePress, handleEditNote, handleDeleteNote, toggleFavorite, togglePin, toggleArchive, duplicateNote]);



  // Render empty state
  const renderEmptyState = useCallback(() => (
    <View style={styles.emptyState}>
      <Ionicons name="document-text-outline" size={64} color={colors.textTertiary} />
      <Text style={styles.emptyStateTitle}>
        {currentView === 'search' && !searchQuery ? 'Search Notes' : 'No Notes Yet'}
      </Text>
      <Text style={styles.emptyStateSubtitle}>
        {currentView === 'search' 
          ? searchQuery ? 'No notes match your search' : 'Enter a search term to find notes'
          : 'Create your first note to get started'
        }
      </Text>
      {currentView !== 'search' && (
        <TouchableOpacity
          style={styles.createButton}
          onPress={() => setCurrentView('editor')}
        >
          <Text style={styles.createButtonText}>Create Note</Text>
        </TouchableOpacity>
      )}
    </View>
  ), [currentView, colors, searchQuery]);

  // Render header
  const renderHeader = useCallback(() => (
    <View style={styles.header}>
      <View style={styles.headerTop}>
        <Text style={styles.appTitle}>Notes</Text>
        <View style={styles.headerActions}>
          {storageLoading && (
            <View style={styles.storageIndicator}>
              <Ionicons name="cloud-upload-outline" size={16} color={colors.primary} />
            </View>
          )}
          <TouchableOpacity
            style={styles.headerButton}
            onPress={() => setCurrentView('search')}
          >
            <Ionicons name="search" size={20} color={colors.textSecondary} />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.headerButton}
            onPress={() => setCurrentView('editor')}
          >
            <Ionicons name="add" size={20} color={colors.primary} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Search Bar */}
      <SearchBar
        value={searchQuery}
        onChangeText={search}
        onSearch={handleSearch}
        onClear={clearSearch}
        suggestions={searchSuggestions}
        placeholder="Search notes by title, content, or tags..."
        filters={{
          sortBy: 'updatedAt',
          sortOrder: 'desc',
          showFavoritesOnly: showFavorites,
          showPinnedOnly: false,
        }}
        onFilterChange={(filters) => {
          if (filters.showFavoritesOnly !== undefined) {
            setShowFavorites(filters.showFavoritesOnly);
          }
        }}
      />

      {/* Filters */}
      <View style={styles.filtersContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <TouchableOpacity
            style={[styles.filterChip, showFavorites && styles.filterChipActive]}
            onPress={() => setShowFavorites(!showFavorites)}
          >
            <Ionicons 
              name={showFavorites ? "heart" : "heart-outline"} 
              size={16} 
              color={showFavorites ? colors.textInverse : colors.textSecondary} 
            />
            <Text style={[styles.filterChipText, showFavorites && styles.filterChipTextActive]}>
              Favorites
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.filterChip, showArchived && styles.filterChipActive]}
            onPress={() => setShowArchived(!showArchived)}
          >
            <Ionicons 
              name={showArchived ? "archive" : "archive-outline"} 
              size={16} 
              color={showArchived ? colors.textInverse : colors.textSecondary} 
            />
            <Text style={[styles.filterChipText, showArchived && styles.filterChipTextActive]}>
              Archived
            </Text>
          </TouchableOpacity>

          {selectedTags.length > 0 && (
            <TouchableOpacity
              style={styles.filterChip}
              onPress={() => setSelectedTags([])}
            >
              <Ionicons name="close-circle" size={16} color={colors.textSecondary} />
              <Text style={styles.filterChipText}>Clear Tags</Text>
            </TouchableOpacity>
          )}
        </ScrollView>
      </View>

      {/* Tag Selector */}
      {selectedTags.length > 0 && (
        <View style={styles.tagSelectorContainer}>
          <TagSelector
            selectedTags={selectedTags}
            availableTags={notes.reduce((tags, note) => {
              if (note.tags) {
                note.tags.forEach(tag => {
                  if (!tags.includes(tag)) tags.push(tag);
                });
              }
              return tags;
            }, [])}
            onTagsChange={handleTagFilterChange}
            onAddNewTag={(tag) => {
              // Tag will be added to the note when editing
            }}
          />
        </View>
      )}

      {/* Stats */}
      <View style={styles.statsContainer}>
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{noteStats.total}</Text>
          <Text style={styles.statLabel}>Total</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{noteStats.favorites}</Text>
          <Text style={styles.statLabel}>Favorites</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{noteStats.active}</Text>
          <Text style={styles.statLabel}>Active</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{noteStats.archived}</Text>
          <Text style={styles.statLabel}>Archived</Text>
        </View>
      </View>
    </View>
  ), [
    colors, spacing, searchQuery, search, clearSearch, searchSuggestions,
    showFavorites, showArchived, selectedTags, notes, noteStats,
    handleSearch, handleTagFilterChange
  ]);

  // Render footer
  const renderFooter = useCallback(() => (
    <View style={styles.footer}>
      <TouchableOpacity style={styles.footerButton} onPress={handleBackup}>
        <Ionicons name="cloud-upload-outline" size={20} color={colors.textSecondary} />
        <Text style={styles.footerButtonText}>Backup</Text>
      </TouchableOpacity>
      
      <TouchableOpacity style={styles.footerButton} onPress={handleRestore}>
        <Ionicons name="cloud-download-outline" size={20} color={colors.textSecondary} />
        <Text style={styles.footerButtonText}>Restore</Text>
      </TouchableOpacity>
      
      <TouchableOpacity style={styles.footerButton} onPress={clearFilters}>
        <Ionicons name="refresh-outline" size={20} color={colors.textSecondary} />
        <Text style={styles.footerButtonText}>Clear Filters</Text>
      </TouchableOpacity>
    </View>
  ), [colors, handleBackup, handleRestore, clearFilters]);

  // Styles
  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    header: {
      backgroundColor: colors.surface,
      paddingTop: spacing.md,
      paddingBottom: spacing.sm,
    },
    headerTop: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: spacing.md,
      marginBottom: spacing.md,
    },
    appTitle: {
      fontSize: typography.h3,
      fontWeight: typography.fontWeight.bold,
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
    filtersContainer: {
      paddingHorizontal: spacing.md,
      marginTop: spacing.sm,
    },
    filterChip: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.surfaceVariant,
      borderRadius: borderRadius.round,
      paddingHorizontal: spacing.sm,
      paddingVertical: spacing.xs,
      marginRight: spacing.sm,
      borderWidth: 1,
      borderColor: colors.border,
    },
    filterChipActive: {
      backgroundColor: colors.primary,
      borderColor: colors.primary,
    },
    filterChipText: {
      fontSize: typography.caption,
      color: colors.textSecondary,
      fontWeight: typography.fontWeight.medium,
      marginLeft: spacing.xs,
    },
    filterChipTextActive: {
      color: colors.textInverse,
    },
    tagSelectorContainer: {
      marginHorizontal: spacing.md,
      marginTop: spacing.sm,
    },
    statsContainer: {
      flexDirection: 'row',
      justifyContent: 'space-around',
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.sm,
      marginTop: spacing.sm,
    },
    statItem: {
      alignItems: 'center',
    },
    statValue: {
      fontSize: typography.h5,
      fontWeight: typography.fontWeight.bold,
      color: colors.primary,
    },
    statLabel: {
      fontSize: typography.caption,
      color: colors.textSecondary,
      marginTop: spacing.xs,
    },
    content: {
      flex: 1,
    },
    sectionHeader: {
      backgroundColor: colors.surfaceVariant,
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.sm,
    },
    sectionTitle: {
      fontSize: typography.bodySmall,
      fontWeight: typography.fontWeight.medium,
      color: colors.textSecondary,
      textTransform: 'uppercase',
      letterSpacing: 0.5,
    },
    emptyState: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      padding: spacing.xxl,
    },
    emptyStateTitle: {
      fontSize: typography.h4,
      fontWeight: typography.fontWeight.semibold,
      color: colors.text,
      marginTop: spacing.md,
      marginBottom: spacing.sm,
    },
    emptyStateSubtitle: {
      fontSize: typography.body,
      color: colors.textSecondary,
      textAlign: 'center',
      marginBottom: spacing.lg,
    },
    createButton: {
      backgroundColor: colors.primary,
      paddingHorizontal: spacing.lg,
      paddingVertical: spacing.md,
      borderRadius: borderRadius.md,
    },
    createButtonText: {
      color: colors.textInverse,
      fontSize: typography.body,
      fontWeight: typography.fontWeight.medium,
    },
    footer: {
      flexDirection: 'row',
      justifyContent: 'space-around',
      paddingVertical: spacing.md,
      
      backgroundColor: colors.surface,
    },
    footerButton: {
      alignItems: 'center',
      padding: spacing.sm,
    },
    footerButtonText: {
      fontSize: typography.caption,
      color: colors.textSecondary,
      marginTop: spacing.xs,
    },
    searchPrompt: {
      padding: spacing.lg,
      alignItems: 'center',
      backgroundColor: colors.surfaceVariant,
      margin: spacing.md,
      borderRadius: borderRadius.md,
    },
    searchPromptTitle: {
      fontSize: typography.h5,
      fontWeight: typography.fontWeight.semibold,
      color: colors.text,
      marginBottom: spacing.sm,
      textAlign: 'center',
    },
    searchPromptSubtitle: {
      fontSize: typography.body,
      color: colors.textSecondary,
      textAlign: 'center',
      lineHeight: typography.lineHeight.body,
    },
    searchPromptCount: {
      fontSize: typography.bodySmall,
      color: colors.primary,
      fontWeight: typography.fontWeight.medium,
      marginTop: spacing.sm,
      textAlign: 'center',
    },
    storageIndicator: {
      padding: spacing.xs,
      marginRight: spacing.xs,
      borderRadius: borderRadius.sm,
      backgroundColor: colors.primary + '20',
    },
  });

  // Render different views
  if (currentView === 'editor') {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle={colors.background === '#FFFFFF' ? 'dark-content' : 'light-content'} />
        <NoteEditor
          note={editingNote}
          onSave={handleSaveNote}
          onCancel={() => {
            setCurrentView('notes');
            setEditingNote(null);
          }}
          onDelete={editingNote ? () => handleDeleteNote(editingNote.id) : undefined}
        />
      </SafeAreaView>
    );
  }

  if (currentView === 'search') {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle={colors.background === '#FFFFFF' ? 'dark-content' : 'light-content'} />
        <View style={styles.header}>
          <View style={styles.headerTop}>
            <TouchableOpacity
              style={styles.headerButton}
              onPress={() => setCurrentView('notes')}
            >
              <Ionicons name="arrow-back" size={20} color={colors.textSecondary} />
            </TouchableOpacity>
            <Text style={styles.appTitle}>
              {searchQuery ? `Search: "${searchQuery}"` : 'Search Notes'}
            </Text>
            <View style={styles.headerActions}>
              {searchQuery && (
                <TouchableOpacity
                  style={styles.headerButton}
                  onPress={clearSearch}
                >
                  <Ionicons name="close" size={20} color={colors.textSecondary} />
                </TouchableOpacity>
              )}
            </View>
          </View>
          <SearchBar
            value={searchQuery}
            onChangeText={search}
            onSearch={handleSearch}
            onClear={clearSearch}
            suggestions={searchSuggestions}
          />
        </View>
        
        {!searchQuery ? (
          <View style={styles.searchPrompt}>
            <Text style={styles.searchPromptTitle}>Search Your Notes</Text>
            <Text style={styles.searchPromptSubtitle}>
              Enter a search term above to find specific notes, or browse all your notes below.
            </Text>
            <Text style={styles.searchPromptCount}>
              {filteredNotes.length} note{filteredNotes.length !== 1 ? 's' : ''} available
            </Text>
          </View>
        ) : null}
        
        <FlatList
          data={displayNotes}
          renderItem={renderNoteItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={[
            styles.content,
            { paddingBottom: displayNotes.length === 0 ? 0 : spacing.lg }
          ]}
          ListEmptyComponent={renderEmptyState}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />
          }
          showsVerticalScrollIndicator={false}
        />
      </SafeAreaView>
    );
  }

  // Main notes view
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle={colors.background === '#FFFFFF' ? 'dark-content' : 'light-content'} />
      
      {renderHeader()}
      
      <FlatList
        data={displayNotes}
        renderItem={renderNoteItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.content}
        ListEmptyComponent={renderEmptyState}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />
        }
        ListFooterComponent={renderFooter}
      />
    </SafeAreaView>
  );
};

export default App;
