// Demo Notes Application
// This file demonstrates the key features of the Notes app

import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

// Example usage of the Notes application components and hooks

/*
// 1. Basic Note Creation
import { useNotes } from './hooks/useNotes';

const CreateNoteExample = () => {
  const { createNote } = useNotes();
  
  const handleCreateNote = async () => {
    const newNote = await createNote({
      title: 'My First Note',
      content: 'This is the content of my first note. It can be quite long and contain multiple paragraphs.',
      tags: ['personal', 'important', 'demo']
    });
    console.log('Note created:', newNote);
  };
  
  return (
    <View>
      <Text onPress={handleCreateNote}>Create Note</Text>
    </View>
  );
};

// 2. Theme Management


const ThemeExample = () => {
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
  
  
  
  return (
    <View style={{ backgroundColor: colors.background }}>
      <Text style={{ color: colors.text }}>
        Default theme (no switching)
      </Text>
    </View>
  );
};

// 3. Search Functionality
import { useSearch } from './hooks/useSearch';

const SearchExample = () => {
  const { search, searchResults, searchQuery } = useSearch(notes, ['title', 'content']);
  
  const handleSearch = (query) => {
    search(query);
  };
  
  return (
    <View>
      <Text>Search Results: {searchResults.length}</Text>
      <Text>Current Query: {searchQuery}</Text>
    </View>
  );
};

// 4. Storage Operations
import { useAsyncStorage } from './hooks/useAsyncStorage';

const StorageExample = () => {
  const { value, setValue, loading, error } = useAsyncStorage('demo-key', 'default-value');
  
  const updateValue = () => {
    setValue('new-value-' + Date.now());
  };
  
  return (
    <View>
      <Text>Stored Value: {value}</Text>
      <Text>Loading: {loading ? 'Yes' : 'No'}</Text>
      <Text>Error: {error || 'None'}</Text>
      <Text onPress={updateValue}>Update Value</Text>
    </View>
  );
};

// 5. Component Usage Examples

// NoteCard Component
import NoteCard from './components/NoteCard';

const NoteCardExample = () => {
  const sampleNote = {
    id: '1',
    title: 'Sample Note',
    content: 'This is a sample note to demonstrate the NoteCard component.',
    tags: ['sample', 'demo'],
    isFavorite: true,
    isPinned: false,
    isArchived: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  
  return (
    <NoteCard
      note={sampleNote}
      onPress={(note) => console.log('Note pressed:', note.title)}
      onEdit={(note) => console.log('Edit note:', note.title)}
      onDelete={(id) => console.log('Delete note:', id)}
      onToggleFavorite={(id) => console.log('Toggle favorite:', id)}
      onTogglePin={(id) => console.log('Toggle pin:', id)}
      onToggleArchive={(id) => console.log('Toggle archive:', id)}
      onDuplicate={(id) => console.log('Duplicate note:', id)}
    />
  );
};

// SearchBar Component
import SearchBar from './components/SearchBar';

const SearchBarExample = () => {
  const handleSearch = (query) => {
    console.log('Search query:', query);
  };
  
  const handleFilterChange = (filters) => {
    console.log('Filters changed:', filters);
  };
  
  return (
    <SearchBar
      placeholder="Search notes..."
      onSearch={handleSearch}
      onFilterChange={handleFilterChange}
      suggestions={['react', 'native', 'notes', 'app']}
    />
  );
};

// TagSelector Component
import TagSelector from './components/TagSelector';

const TagSelectorExample = () => {
  const [selectedTags, setSelectedTags] = React.useState(['demo', 'example']);
  
  const handleTagsChange = (tags) => {
    setSelectedTags(tags);
    console.log('Tags changed:', tags);
  };
  
  return (
    <TagSelector
      selectedTags={selectedTags}
      availableTags={['react', 'native', 'notes', 'demo', 'example', 'tutorial']}
      onTagsChange={handleTagsChange}
      onAddNewTag={(tag) => console.log('New tag added:', tag)}
    />
  );
};

*/

// Main Demo Component
const NotesAppDemo = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Notes Application Demo</Text>
      <Text style={styles.subtitle}>
        This is a comprehensive React Native Notes application that demonstrates:
      </Text>
      
      <View style={styles.featureList}>
        <Text style={styles.feature}>✅ State Management with useState and useEffect</Text>
        <Text style={styles.feature}>✅ Custom Hooks for AsyncStorage, Theme, Notes, and Search</Text>
        <Text style={styles.feature}>✅ Reusable Components with React.memo</Text>
        <Text style={styles.feature}>✅ Persistent Storage with AsyncStorage</Text>

        <Text style={styles.feature}>✅ Advanced Search and Filtering</Text>
        <Text style={styles.feature}>✅ Tag Management System</Text>
        <Text style={styles.feature}>✅ Note CRUD Operations</Text>
        <Text style={styles.feature}>✅ Error Handling and Loading States</Text>
        <Text style={styles.feature}>✅ Responsive and Accessible UI</Text>
      </View>
      
      <Text style={styles.note}>
        To see the full application in action, run the app and navigate through the different screens.
        The app includes a main notes list, note editor, and search functionality.
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    color: '#333',
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 20,
    color: '#666',
  },
  featureList: {
    marginBottom: 20,
  },
  feature: {
    fontSize: 14,
    marginBottom: 8,
    color: '#444',
  },
  note: {
    fontSize: 14,
    fontStyle: 'italic',
    textAlign: 'center',
    color: '#888',
    lineHeight: 20,
  },
});

export default NotesAppDemo;
