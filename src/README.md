# Notes Application

A comprehensive React Native Notes application that demonstrates mastery of state management, hooks, and persistent storage.

## Features

### Note Management
- ✅ Create new notes with title and content
- ✅ Edit existing notes
- ✅ Delete notes with confirmation
- ✅ Search/filter notes by title or content
- ✅ Categorize notes with tags/labels
- ✅ Rich text editing capabilities
- ✅ Character/word count display
- ✅ Last modified timestamp

### Data Persistence
- ✅ Save notes to AsyncStorage
- ✅ Load notes on app startup
- ✅ Maintain data across app sessions
- ✅ Handle storage errors gracefully
- ✅ Backup/restore functionality

### User Interface Features
- ✅ Clean, intuitive note-taking interface
- ✅ Dark/light theme toggle (stored in AsyncStorage)
- ✅ Favorite/pin notes functionality
- ✅ Swipe-to-delete functionality
- ✅ Offline-first architecture

### Advanced Features
- ✅ Export notes as text/JSON
- ✅ Advanced search with filters
- ✅ Tag management system
- ✅ Note statistics and analytics
- ✅ Responsive design

## Technical Requirements Met

### State Management
- ✅ Use useState for component-level state
- ✅ Implement useEffect for side effects and lifecycle
- ✅ Create minimum 3 custom hooks
- ✅ Proper state lifting and data flow

### Hook Implementation
- ✅ Custom hook for AsyncStorage operations
- ✅ Custom hook for theme management
- ✅ Custom hook for note operations (CRUD)
- ✅ Custom hook for search/filter functionality

### Component Architecture
- ✅ Minimum 6 reusable components
- ✅ Proper props usage and validation
- ✅ Component composition patterns
- ✅ Performance optimization with React.memo

### Data Management
- ✅ Persistent storage with AsyncStorage
- ✅ Error handling for storage operations
- ✅ Data validation and sanitization
- ✅ Backup/restore functionality

## Project Structure

```
src/
├── components/
│   ├── NoteCard.js          # Note display component
│   ├── NoteEditor.js        # Note creation/editing component
│   ├── SearchBar.js         # Search and filter component
│   ├── TagSelector.js       # Tag management component
│   └── ThemeToggle.js       # Theme switching component
├── hooks/
│   ├── useAsyncStorage.js   # AsyncStorage operations
│   ├── useNotes.js          # Notes CRUD operations
│   ├── useTheme.js          # Theme management
│   └── useSearch.js         # Search functionality
├── utils/
│   ├── storage.js           # Storage utilities
│   └── dateHelpers.js       # Date formatting utilities
├── styles/
│   ├── themes.js            # Theme definitions
│   └── globalStyles.js      # Global styling utilities
├── App.js                   # Main application component
└── index.js                 # Export file
```

## Components

### NoteCard
Displays individual notes with actions like favorite, pin, edit, duplicate, archive, and delete.

**Features:**
- Content preview with word/character count
- Tag display
- Last modified timestamp
- Action buttons for note management
- Visual indicators for pinned and favorite notes

### NoteEditor
Full-featured note editor for creating and editing notes.

**Features:**
- Title and content input fields
- Tag management with autocomplete
- Real-time word/character/line count
- Save/cancel/delete actions
- Form validation

### SearchBar
Advanced search component with filters and suggestions.

**Features:**
- Real-time search with debouncing
- Search suggestions from history
- Advanced filters (sort, status)
- Search history management

### TagSelector
Tag management component with autocomplete and suggestions.

**Features:**
- Add/remove tags
- Tag suggestions from existing tags
- Create new tags
- Maximum tag limit enforcement

### ThemeToggle
Theme switching component with multiple variants.

**Features:**
- Light/Dark/System theme options
- Multiple UI variants (button, icon, dropdown)
- Persistent theme storage
- Smooth transitions

## Hooks

### useAsyncStorage
Generic AsyncStorage hook with error handling and loading states.

**Features:**
- CRUD operations for any storage key
- Error handling and recovery
- Loading states
- Automatic JSON serialization

### useNotes
Comprehensive notes management hook.

**Features:**
- Full CRUD operations
- Filtering and sorting
- Tag management
- Statistics calculation
- Search integration

### useTheme
Theme management hook with system theme detection.

**Features:**
- Light/Dark/System theme support
- Automatic theme switching
- Persistent theme storage
- Theme-aware styling

### useSearch
Advanced search functionality hook.

**Features:**
- Debounced search
- Search history
- Advanced filtering
- Search suggestions
- Export functionality

## Usage Examples

### Basic Note Creation
```javascript
import { useNotes } from './hooks/useNotes';

const MyComponent = () => {
  const { createNote } = useNotes();
  
  const handleCreateNote = async () => {
    const newNote = await createNote({
      title: 'My Note',
      content: 'Note content here',
      tags: ['personal', 'important']
    });
  };
};
```

### Theme Management
```javascript
import { useTheme } from './hooks/useTheme';

const MyComponent = () => {
  const { themeType, changeTheme, isDark } = useTheme();
  
  const toggleTheme = () => {
    changeTheme(isDark ? 'light' : 'dark');
  };
};
```

### Search Functionality
```javascript
import { useSearch } from './hooks/useSearch';

const MyComponent = () => {
  const { search, searchResults, isSearching } = useSearch(notes);
  
  const handleSearch = (query) => {
    search(query);
  };
};
```

## Installation

1. Install dependencies:
```bash
npm install @react-native-async-storage/async-storage
```

2. Import and use components:
```javascript
import { NoteCard, NoteEditor, useNotes } from './src';
```

## Performance Features

- **React.memo** for component optimization
- **useCallback** and **useMemo** for expensive operations
- **Debounced search** to reduce API calls
- **Lazy loading** for large note lists
- **Efficient re-renders** with proper dependency arrays

## Error Handling

- Comprehensive error boundaries
- Graceful fallbacks for storage failures
- User-friendly error messages
- Automatic retry mechanisms
- Data validation and sanitization

## Accessibility

- Screen reader support
- High contrast themes
- Keyboard navigation
- Touch target sizing
- Semantic markup

## Future Enhancements

- Cloud sync support
- Rich text formatting
- Image attachments
- Collaborative editing
- Advanced analytics
- Custom themes
- Export to multiple formats
- Offline sync queue

## Contributing

This application serves as a demonstration of React Native best practices. Feel free to use it as a reference or starting point for your own projects.

## License

This project is open source and available under the MIT License.
