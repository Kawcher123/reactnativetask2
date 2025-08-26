import { useCallback, useEffect, useState } from 'react';
import { storage } from '../utils/storage';

export const useAsyncStorage = (key, initialValue = null) => {
  const [storedValue, setStoredValue] = useState(initialValue);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Load value from storage on mount
  useEffect(() => {
    loadValue();
  }, [key, loadValue]);

  const loadValue = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const value = await storage.getItem(key);
      setStoredValue(value !== null ? value : initialValue);
    } catch (err) {
      setError(err.message);
      console.error('Error loading from AsyncStorage:', err);
    } finally {
      setLoading(false);
    }
  }, [key, initialValue]);

  const setValue = useCallback(async (value) => {
    try {
      setError(null);
      setLoading(true);
      
      // Allow value to be a function so we have the same API as useState
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      
      // Save to storage
      await storage.setItem(key, valueToStore);
      
      // Update state
      setStoredValue(valueToStore);
      
      return true;
    } catch (err) {
      setError(err.message);
      console.error('Error saving to AsyncStorage:', err);
      return false;
    } finally {
      setLoading(false);
    }
  }, [key, storedValue]);

  const removeValue = useCallback(async () => {
    try {
      setError(null);
      setLoading(true);
      
      await storage.removeItem(key);
      setStoredValue(initialValue);
      
      return true;
    } catch (err) {
      setError(err.message);
      console.error('Error removing from AsyncStorage:', err);
      return false;
    } finally {
      setLoading(false);
    }
  }, [key, initialValue]);

  const clearAll = useCallback(async () => {
    try {
      setError(null);
      setLoading(true);
      
      await storage.clear();
      setStoredValue(initialValue);
      
      return true;
    } catch (err) {
      setError(err.message);
      console.error('Error clearing AsyncStorage:', err);
      return false;
    } finally {
      setLoading(false);
    }
  }, [initialValue]);

  const refresh = useCallback(() => {
    loadValue();
  }, [loadValue]);

  return {
    value: storedValue,
    setValue,
    removeValue,
    clearAll,
    loading,
    error,
    refresh,
  };
};

// Specialized hook for notes storage
export const useNotesStorage = () => {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [storageLoading, setStorageLoading] = useState(false);
  const [error, setError] = useState(null);

  const loadNotes = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const storedNotes = await storage.getItem('notes');
      setNotes(storedNotes || []);
    } catch (err) {
      setError(err.message);
      console.error('Error loading notes:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  const saveNotes = useCallback(async (newNotes) => {
    try {
      setError(null);
      setLoading(true);
      
      await storage.setItem('notes', newNotes);
      setNotes(newNotes);
      
      return true;
    } catch (err) {
      setError(err.message);
      console.error('Error saving notes:', err);
      return false;
    } finally {
      setLoading(false);
    }
  }, []);

  const addNote = useCallback(async (note) => {
    try {
      setError(null);
      
      const newNote = {
        ...note,
        id: Date.now().toString(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      
      // Update state immediately for instant UI feedback
      const updatedNotes = [newNote, ...notes];
      setNotes(updatedNotes);
      
      // Then save to storage in the background
      setStorageLoading(true);
      try {
        await storage.setItem('notes', updatedNotes);
      } finally {
        setStorageLoading(false);
      }
      
      return newNote;
    } catch (err) {
      // If storage fails, revert the state change
      setNotes(notes);
      setError(err.message);
      console.error('Error adding note:', err);
      return null;
    }
  }, [notes]);

  const updateNote = useCallback(async (id, updates) => {
    try {
      setError(null);
      
      const noteIndex = notes.findIndex(note => note.id === id);
      if (noteIndex === -1) {
        throw new Error('Note not found');
      }
      
      // Update state immediately for instant UI feedback
      const updatedNotes = [...notes];
      updatedNotes[noteIndex] = {
        ...updatedNotes[noteIndex],
        ...updates,
        updatedAt: new Date().toISOString(),
      };
      
      setNotes(updatedNotes);
      
      // Then save to storage in the background
      setStorageLoading(true);
      try {
        await storage.setItem('notes', updatedNotes);
      } finally {
        setStorageLoading(false);
      }
      
      return updatedNotes[noteIndex];
    } catch (err) {
      // If storage fails, revert the state change
      setNotes(notes);
      setError(err.message);
      console.error('Error updating note:', err);
      return null;
    }
  }, [notes]);

  const deleteNote = useCallback(async (id) => {
    try {
      setError(null);
      
      // Update state immediately for instant UI feedback
      const updatedNotes = notes.filter(note => note.id !== id);
      setNotes(updatedNotes);
      
      // Then save to storage in the background
      setStorageLoading(true);
      try {
        await storage.setItem('notes', updatedNotes);
      } finally {
        setStorageLoading(false);
      }
      
      return true;
    } catch (err) {
      // If storage fails, revert the state change
      setNotes(notes);
      setError(err.message);
      console.error('Error deleting note:', err);
      return false;
    }
  }, [notes]);

  const toggleFavorite = useCallback(async (noteId) => {
    try {
      setError(null);
      
      const favorites = await storage.getItem('favorites') || [];
      const isFavorite = favorites.includes(noteId);
      
      let newFavorites;
      if (isFavorite) {
        newFavorites = favorites.filter(id => id !== noteId);
      } else {
        newFavorites = [...favorites, noteId];
      }
      
      // Update notes state immediately for instant UI feedback
      const updatedNotes = notes.map(note => ({
        ...note,
        isFavorite: newFavorites.includes(note.id),
      }));
      
      setNotes(updatedNotes);
      
      // Then save to storage in the background
      setStorageLoading(true);
      try {
        await storage.setItem('favorites', newFavorites);
      } finally {
        setStorageLoading(false);
      }
      
      return !isFavorite;
    } catch (err) {
      // If storage fails, revert the state change
      setNotes(notes);
      setError(err.message);
      console.error('Error toggling favorite:', err);
      return false;
    }
  }, [notes]);

  // Load notes on mount
  useEffect(() => {
    loadNotes();
  }, [loadNotes]);

  return {
    notes,
    loading,
    storageLoading,
    error,
    loadNotes,
    saveNotes,
    addNote,
    updateNote,
    deleteNote,
    toggleFavorite,
    refresh: loadNotes,
  };
};










