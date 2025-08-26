# 📝 Notes Application - React Native

A comprehensive Notes Application built with React Native and Expo that demonstrates mastery of state management, hooks, and persistent storage.

## 🖼️ Screenshots

### Main Notes View
![Main Notes View](screenshots/1.png)

### Search and Editor View
![Search and Editor View](screenshots/2.png)

## ✨ Features

### 📱 Note Management
- **Create** new notes with title and content
- **Edit** existing notes with rich text editing
- **Delete** notes with confirmation dialog
- **Search/Filter** notes by title, content, or tags
- **Categorize** notes with tags/labels
- **Favorite/Pin** important notes
- **Archive** notes for organization
- **Duplicate** notes for templates

### 💾 Data Persistence
- **AsyncStorage** for offline-first architecture
- **Automatic saving** with instant UI updates
- **Data persistence** across app sessions
- **Error handling** for storage operations
- **Backup/Restore** functionality
- **Storage status indicators**

### 🎨 User Interface
- **Clean, intuitive** note-taking interface
- **Responsive design** for all screen sizes
- **Smooth animations** and transitions
- **Accessibility features** built-in
- **Modern Material Design** principles

### 🔍 Advanced Features
- **Real-time search** with debouncing
- **Advanced filtering** by tags, status, and date
- **Sorting options** (date, title, creation time)
- **Word/character count** display
- **Last modified timestamps**
- **Swipe-to-delete** functionality
- **Export notes** as text/JSON
- **Search history** and suggestions

## 🏗️ Technical Architecture

### State Management
- **useState** for component-level state
- **useEffect** for side effects and lifecycle
- **Custom hooks** for specialized functionality
- **State lifting** and proper data flow
- **Performance optimization** with React.memo

### Custom Hooks
- **useAsyncStorage** - Generic AsyncStorage operations
- **useNotes** - Comprehensive note management (CRUD)
- **useSearch** - Search, filtering, and suggestions

### Component Architecture
- **6+ reusable components** with proper composition
- **Props validation** and TypeScript-like structure
- **Performance optimization** with React.memo
- **Consistent theming** across all components

## 📁 File Structure

```
reactnativetask2/
├── app/                          # Expo Router (Entry Point)
│   ├── _layout.tsx              # Root layout
│   ├── (tabs)/                  # Tab navigation
│   │   ├── _layout.tsx          # Tab layout
│   │   ├── explore.tsx          # Explore tab
│   │   └── index.tsx            # Main tab
│   └── +not-found.tsx           # 404 page
├── src/                         # Source Code
│   ├── components/              # Reusable UI Components
│   │   ├── NoteCard.js          # Individual note display
│   │   ├── NoteEditor.js        # Note creation/editing
│   │   ├── SearchBar.js         # Search input with filters
│   │   └── TagSelector.js       # Tag management
│   ├── hooks/                   # Custom React Hooks
│   │   ├── useAsyncStorage.js   # AsyncStorage operations
│   │   ├── useNotes.js          # Note CRUD operations
│   │   └── useSearch.js         # Search and filtering
│   ├── utils/                   # Utility Functions
│   │   ├── storage.js           # Storage abstraction layer
│   │   └── dateHelpers.js       # Date formatting utilities
│   ├── styles/                  # Styling
│   ├── App.js                   # Main application component
│   ├── index.js                 # Export barrel file
│   └── demo.js                  # Component showcase
├── assets/                      # Static Assets
│   ├── fonts/                   # Custom fonts
│   └── images/                  # App icons and images
├── constants/                    # App Constants
│   └── Colors.ts                # Color definitions
├── package.json                  # Dependencies and scripts
├── tsconfig.json                # TypeScript configuration
└── README.md                    # This file
```

## 🚀 Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Expo CLI
- iOS Simulator or Android Emulator (optional)

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm start
# or
npx expo start
```

### 3. Run on Device/Simulator
- **iOS**: Press `i` in terminal or scan QR with Camera app
- **Android**: Press `a` in terminal or scan QR with Expo Go
- **Web**: Press `w` in terminal

## 🎯 Key Components

### NoteCard
- Displays note title, content preview, tags, and metadata
- Action buttons for edit, delete, favorite, pin, archive
- Swipe gestures for quick actions
- Real-time word/character count display

### NoteEditor
- Rich text editing with title and content
- Tag management with suggestions
- Auto-save functionality
- Change detection and validation

### SearchBar
- Debounced search input
- Advanced filter options
- Search suggestions and history
- Real-time results



## 🔧 Custom Hooks

### useAsyncStorage
```javascript
const { value, setValue, removeValue, loading, error } = useAsyncStorage('key');
```

### useNotes
```javascript
const { 
  notes, 
  createNote, 
  updateNote, 
  deleteNote,
  toggleFavorite,
  filterByTags 
} = useNotes();
```



### useSearch
```javascript
const { 
  search, 
  searchResults, 
  performSearch,
  searchHistory 
} = useSearch(notes, ['title', 'content', 'tags']);
```



## 📊 Performance Features

- **React.memo** for component optimization
- **useCallback** and **useMemo** for expensive operations
- **Debounced search** to reduce API calls
- **Lazy loading** of components
- **Optimized re-renders** with proper dependencies

## 🛡️ Error Handling

- **Storage error recovery** with state reversion
- **Network error handling** for cloud features
- **User-friendly error messages**
- **Graceful degradation** when features fail
- **Data validation** and sanitization

## ♿ Accessibility

- **Screen reader support** with proper labels

- **Touch target sizing** for mobile
- **Keyboard navigation** support
- **Color blindness** considerations

## 🔮 Future Enhancements

- [ ] **Cloud sync** with backend services
- [ ] **Rich text editing** with markdown support
- [ ] **Collaborative notes** and sharing
- [ ] **Voice notes** and transcription
- [ ] **Advanced search** with AI suggestions
- [ ] **Note templates** and categories
- [ ] **Export to PDF** and other formats
- [ ] **Widgets** for home screen
- [ ] **Push notifications** for reminders
- [ ] **Offline-first** with sync queue

## 🧪 Testing

### Run Linting
```bash
npm run lint
```

### Run Tests (when implemented)
```bash
npm test
```

## 📱 Platform Support

- ✅ **iOS** - Native iOS app
- ✅ **Android** - Native Android app
- ✅ **Web** - Progressive Web App
- 🔄 **Windows** - React Native Windows (planned)
- 🔄 **macOS** - React Native macOS (planned)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Expo** for the amazing development platform
- **React Native** community for inspiration
- **Material Design** for design principles
- **AsyncStorage** for persistent data storage

---

**Built with ❤️ using React Native and Expo**

*Last updated: December 2024*
