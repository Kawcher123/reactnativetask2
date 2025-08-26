import { useCallback, useMemo, useState } from 'react';
import { groupByDate, sortByDate } from '../utils/dateHelpers';
import { useNotesStorage } from './useAsyncStorage';

export const useNotes = (showArchived = false, showFavorites = false, selectedTags = []) => {
  const {
    notes,
    loading,
    error,
    addNote,
    updateNote,
    deleteNote,
    toggleFavorite,
    refresh,
  } = useNotesStorage();

  // Local state for filtering and search
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('updatedAt');
  const [sortOrder, setSortOrder] = useState('desc');

  // Filtered and sorted notes
  const filteredNotes = useMemo(() => {
    let filtered = [...notes];

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(note => 
        note.title?.toLowerCase().includes(query) ||
        note.content?.toLowerCase().includes(query) ||
        note.tags?.some(tag => tag.toLowerCase().includes(query))
      );
    }

    // Filter by selected tags
    if (selectedTags.length > 0) {
      filtered = filtered.filter(note =>
        note.tags?.some(tag => selectedTags.includes(tag))
      );
    }

    // Filter by favorites
    if (showFavorites) {
      filtered = filtered.filter(note => note.isFavorite);
    }

    // Filter by archived status
    if (showArchived) {
      filtered = filtered.filter(note => note.isArchived);
    } else {
      // By default, show non-archived notes
      filtered = filtered.filter(note => !note.isArchived);
    }

    return filtered;
  }, [notes, searchQuery, selectedTags, showFavorites, showArchived]);

  // Sorted notes
  const sortedNotes = useMemo(() => {
    return sortByDate(filteredNotes, sortBy, sortOrder === 'asc');
  }, [filteredNotes, sortBy, sortOrder]);

  // Grouped notes by date
  const groupedNotes = useMemo(() => {
    return groupByDate(sortedNotes, sortBy);
  }, [sortedNotes, sortBy]);

  // Get all unique tags from notes
  const allTags = useMemo(() => {
    const tags = new Set();
    notes.forEach(note => {
      if (note.tags) {
        note.tags.forEach(tag => tags.add(tag));
      }
    });
    return Array.from(tags).sort();
  }, [notes]);

  // Get note statistics
  const noteStats = useMemo(() => {
    const total = notes.length;
    const favorites = notes.filter(note => note.isFavorite).length;
    const archived = notes.filter(note => note.isArchived).length;
    const active = total - archived;
    
    return { total, favorites, archived, active };
  }, [notes]);

  // Create a new note
  const createNote = useCallback(async (noteData) => {
    const newNote = {
      title: noteData.title || '',
      content: noteData.content || '',
      tags: noteData.tags || [],
      isFavorite: false,
      isArchived: false,
      isPinned: false,
      color: noteData.color || null,
      ...noteData,
    };

    return await addNote(newNote);
  }, [addNote]);

  // Update note content
  const editNote = useCallback(async (id, updates) => {
    return await updateNote(id, updates);
  }, [updateNote]);

  // Archive/unarchive note
  const toggleArchive = useCallback(async (id) => {
    const note = notes.find(n => n.id === id);
    if (note) {
      return await updateNote(id, { isArchived: !note.isArchived });
    }
    return null;
  }, [notes, updateNote]);

  // Pin/unpin note
  const togglePin = useCallback(async (id) => {
    const note = notes.find(n => n.id === id);
    if (note) {
      return await updateNote(id, { isPinned: !note.isPinned });
    }
    return null;
  }, [notes, updateNote]);

  // Add tag to note
  const addTagToNote = useCallback(async (id, tag) => {
    const note = notes.find(n => n.id === id);
    if (note) {
      const currentTags = note.tags || [];
      if (!currentTags.includes(tag)) {
        const updatedTags = [...currentTags, tag];
        return await updateNote(id, { tags: updatedTags });
      }
    }
    return note;
  }, [notes, updateNote]);

  // Remove tag from note
  const removeTagFromNote = useCallback(async (id, tag) => {
    const note = notes.find(n => n.id === id);
    if (note) {
      const currentTags = note.tags || [];
      const updatedTags = currentTags.filter(t => t !== tag);
      return await updateNote(id, { tags: updatedTags });
    }
    return note;
  }, [notes, updateNote]);

  // Duplicate note
  const duplicateNote = useCallback(async (id) => {
    const note = notes.find(n => n.id === id);
    if (note) {
      const duplicatedNote = {
        title: `${note.title} (Copy)`,
        content: note.content,
        tags: note.tags,
        color: note.color,
      };
      return await createNote(duplicatedNote);
    }
    return null;
  }, [notes, createNote]);

  // Move note to different position
  const moveNote = useCallback(async (id, newIndex) => {
    const noteIndex = notes.findIndex(n => n.id === id);
    if (noteIndex !== -1 && newIndex >= 0 && newIndex < notes.length) {
      const updatedNotes = [...notes];
      const [movedNote] = updatedNotes.splice(noteIndex, 1);
      updatedNotes.splice(newIndex, 0, movedNote);
      
      // Update the updatedAt timestamp
      movedNote.updatedAt = new Date().toISOString();
      
      // Save to storage
      await refresh();
      return true;
    }
    return false;
  }, [notes, refresh]);

  // Search notes
  const searchNotes = useCallback((query) => {
    setSearchQuery(query);
  }, []);



  // Clear all filters
  const clearFilters = useCallback(() => {
    setSearchQuery('');
  }, []);

  // Change sort order
  const changeSortOrder = useCallback((field, order) => {
    setSortBy(field);
    setSortOrder(order);
  }, []);

  // Get notes by category
  const getNotesByCategory = useCallback((category) => {
    switch (category) {
      case 'all':
        return sortedNotes;
      case 'favorites':
        return sortedNotes.filter(note => note.isFavorite);
      case 'archived':
        return sortedNotes.filter(note => note.isArchived);
      case 'pinned':
        return sortedNotes.filter(note => note.isPinned);
      case 'recent':
        return sortedNotes.slice(0, 10);
      default:
        return sortedNotes;
    }
  }, [sortedNotes]);

  // Get note by ID
  const getNoteById = useCallback((id) => {
    return notes.find(note => note.id === id);
  }, [notes]);

  // Check if note exists
  const noteExists = useCallback((id) => {
    return notes.some(note => note.id === id);
  }, [notes]);

  // Get notes count by category
  const getNotesCount = useCallback((category) => {
    switch (category) {
      case 'all':
        return notes.length;
      case 'favorites':
        return notes.filter(note => note.isFavorite).length;
      case 'archived':
        return notes.filter(note => note.isArchived).length;
      case 'pinned':
        return notes.filter(note => note.isPinned).length;
      default:
        return 0;
    }
  }, [notes]);

  return {
    // Notes data
    notes: sortedNotes,
    groupedNotes,
    allNotes: notes,
    allTags,
    
    // State
    loading,
    error,
    searchQuery,
    sortBy,
    sortOrder,
    
    // Statistics
    noteStats,
    
    // Actions
    createNote,
    editNote,
    deleteNote,
    duplicateNote,
    moveNote,
    toggleFavorite,
    toggleArchive,
    togglePin,
    addTagToNote,
    removeTagFromNote,
    
    // Search and filtering
    searchNotes,
    clearFilters,
    changeSortOrder,
    
    // Utility functions
    getNotesByCategory,
    getNoteById,
    noteExists,
    getNotesCount,
    refresh,
  };
};
