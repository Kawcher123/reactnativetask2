import AsyncStorage from '@react-native-async-storage/async-storage';

// Storage keys
const STORAGE_KEYS = {
  NOTES: 'notes',
  THEME: 'theme',
  TAGS: 'tags',
  FAVORITES: 'favorites',
};

// Error handling wrapper
const handleStorageError = (error, operation) => {
  console.error(`Storage error during ${operation}:`, error);
  throw new Error(`Failed to ${operation}: ${error.message}`);
};

// Generic storage operations
export const storage = {
  // Get item from storage
  async getItem(key) {
    try {
      const value = await AsyncStorage.getItem(key);
      return value ? JSON.parse(value) : null;
    } catch (error) {
      handleStorageError(error, `get ${key}`);
    }
  },

  // Set item in storage
  async setItem(key, value) {
    try {
      await AsyncStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      handleStorageError(error, `set ${key}`);
    }
  },

  // Remove item from storage
  async removeItem(key) {
    try {
      await AsyncStorage.removeItem(key);
    } catch (error) {
      handleStorageError(error, `remove ${key}`);
    }
  },

  // Clear all storage
  async clear() {
    try {
      await AsyncStorage.clear();
    } catch (error) {
      handleStorageError(error, 'clear storage');
    }
  },

  // Get multiple items
  async getMultiple(keys) {
    try {
      const values = await AsyncStorage.multiGet(keys);
      return values.reduce((acc, [key, value]) => {
        acc[key] = value ? JSON.parse(value) : null;
        return acc;
      }, {});
    } catch (error) {
      handleStorageError(error, 'get multiple items');
    }
  },

  // Set multiple items
  async setMultiple(items) {
    try {
      const keyValuePairs = Object.entries(items).map(([key, value]) => [
        key,
        JSON.stringify(value),
      ]);
      await AsyncStorage.multiSet(keyValuePairs);
    } catch (error) {
      handleStorageError(error, 'set multiple items');
    }
  },
};

// Notes-specific storage operations
export const notesStorage = {
  async getNotes() {
    return await storage.getItem(STORAGE_KEYS.NOTES) || [];
  },

  async saveNotes(notes) {
    await storage.setItem(STORAGE_KEYS.NOTES, notes);
  },

  async addNote(note) {
    const notes = await this.getNotes();
    const newNote = {
      ...note,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    notes.unshift(newNote);
    await this.saveNotes(notes);
    return newNote;
  },

  async updateNote(id, updates) {
    const notes = await this.getNotes();
    const noteIndex = notes.findIndex(note => note.id === id);
    if (noteIndex !== -1) {
      notes[noteIndex] = {
        ...notes[noteIndex],
        ...updates,
        updatedAt: new Date().toISOString(),
      };
      await this.saveNotes(notes);
      return notes[noteIndex];
    }
    throw new Error('Note not found');
  },

  async deleteNote(id) {
    const notes = await this.getNotes();
    const filteredNotes = notes.filter(note => note.id !== id);
    await this.saveNotes(filteredNotes);
  },

  async getFavorites() {
    return await storage.getItem(STORAGE_KEYS.FAVORITES) || [];
  },

  async toggleFavorite(noteId) {
    const favorites = await this.getFavorites();
    const isFavorite = favorites.includes(noteId);
    
    if (isFavorite) {
      const newFavorites = favorites.filter(id => id !== noteId);
      await storage.setItem(STORAGE_KEYS.FAVORITES, newFavorites);
    } else {
      favorites.push(noteId);
      await storage.setItem(STORAGE_KEYS.FAVORITES, favorites);
    }
    
    return !isFavorite;
  },
};

// Theme storage operations
export const themeStorage = {
  async getTheme() {
    return await storage.getItem(STORAGE_KEYS.THEME) || 'light';
  },

  async setTheme(theme) {
    await storage.setItem(STORAGE_KEYS.THEME, theme);
  },
};

// Tags storage operations
export const tagsStorage = {
  async getTags() {
    return await storage.getItem(STORAGE_KEYS.TAGS) || [];
  },

  async saveTags(tags) {
    await storage.setItem(STORAGE_KEYS.TAGS, tags);
  },

  async addTag(tag) {
    const tags = await this.getTags();
    if (!tags.includes(tag)) {
      tags.push(tag);
      await this.saveTags(tags);
    }
    return tags;
  },
};

// Backup and restore functionality
export const backupStorage = {
  async createBackup() {
    try {
      const notes = await notesStorage.getNotes();
      const tags = await tagsStorage.getTags();
      const theme = await themeStorage.getTheme();
      const favorites = await notesStorage.getFavorites();
      
      const backup = {
        notes,
        tags,
        theme,
        favorites,
        timestamp: new Date().toISOString(),
        version: '1.0.0',
      };
      
      return backup;
    } catch (error) {
      handleStorageError(error, 'create backup');
    }
  },

  async restoreBackup(backup) {
    try {
      if (backup.notes) await notesStorage.saveNotes(backup.notes);
      if (backup.tags) await tagsStorage.saveTags(backup.tags);
      if (backup.theme) await themeStorage.setTheme(backup.theme);
      if (backup.favorites) await storage.setItem(STORAGE_KEYS.FAVORITES, backup.favorites);
      
      return true;
    } catch (error) {
      handleStorageError(error, 'restore backup');
    }
  },
};
