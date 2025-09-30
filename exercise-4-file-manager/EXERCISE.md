# Exercise 4: File Manager with Advanced Operations

## 🎯 Goals

Build a comprehensive file manager interface similar to Finder, Windows Explorer, or VS Code's file explorer. This exercise tests your ability to:

- Handle complex hierarchical data structures
- Implement advanced drag-and-drop with nested targets
- Create context menus and keyboard shortcuts
- Manage file operations and state updates
- Build accessible and keyboard-navigable interfaces

## 📋 Requirements

### Core Features
1. **Tree View Navigation**: Expandable folder structure with lazy loading
2. **File Operations**: Create, rename, delete, copy, move files and folders
3. **Drag-and-Drop**: Move files between folders with visual feedback
4. **Context Menus**: Right-click menus with appropriate actions
5. **Search**: Real-time search with filtering and highlighting
6. **Multiple Views**: List, grid, and details view modes
7. **File Preview**: Preview common file types (images, text, etc.)

### 🚀 Bar Raiser Challenges

**Advanced Interactions**:
- **Multi-selection**: Select multiple files with Ctrl/Cmd+click and Shift+click
- **Keyboard Navigation**: Full keyboard support (arrows, Enter, Delete, etc.)
- **Cut/Copy/Paste**: Clipboard operations with keyboard shortcuts
- **Bulk Operations**: Apply actions to multiple selected items
- **Drag Preview**: Custom drag previews showing multiple items
- **Drop Zones**: Visual indicators for valid drop targets

**File System Features**:
- **Breadcrumb Navigation**: Clickable path navigation
- **Favorites/Bookmarks**: Quick access to frequently used folders
- **Recent Files**: Track and display recently accessed items
- **File Associations**: Different icons and actions based on file type
- **Properties Panel**: Detailed file information and metadata
- **File Versioning**: Track file changes and history

**Performance & Scale**:
- **Virtual Scrolling**: Handle thousands of files efficiently
- **Lazy Loading**: Load folder contents on-demand
- **Search Indexing**: Fast search across large directory structures
- **Caching Strategy**: Smart caching for folder contents
- **Worker Threads**: Heavy operations in background threads

## 💡 Tips

### Getting Started
1. Start with a basic tree structure and static file data
2. Implement expand/collapse functionality
3. Add drag-and-drop for moving files
4. Layer on context menus and keyboard shortcuts

### Architecture Suggestions
```
src/
├── components/
│   ├── FileManager/
│   │   ├── FileManager.tsx          # Main container
│   │   ├── FileTree.tsx             # Left sidebar tree
│   │   ├── FileView.tsx             # Main content area
│   │   ├── FileItem.tsx             # Individual file/folder
│   │   └── BreadcrumbNav.tsx        # Path navigation
│   ├── Views/
│   │   ├── ListView.tsx             # List view mode
│   │   ├── GridView.tsx             # Grid view mode
│   │   └── DetailView.tsx           # Detailed view mode
│   ├── Menus/
│   │   ├── ContextMenu.tsx          # Right-click menu
│   │   └── MenuActions.tsx          # Action handlers
│   └── Dialogs/
│       ├── CreateDialog.tsx         # New file/folder
│       ├── RenameDialog.tsx         # Rename items
│       └── PropertiesDialog.tsx     # File properties
├── hooks/
│   ├── useFileSystem.tsx            # File operations
│   ├── useSelection.tsx             # Multi-selection
│   ├── useDragDrop.tsx             # Drag and drop
│   ├── useKeyboard.tsx             # Keyboard shortcuts
│   └── useSearch.tsx               # Search functionality
├── types/
│   ├── fileSystem.ts               # File/folder types
│   └── operations.ts               # Operation types
└── data/
    └── mockFileSystem.ts           # Mock file structure
```

### Data Structure Example
```typescript
interface FileSystemItem {
  id: string;
  name: string;
  type: 'file' | 'folder';
  parentId?: string;
  size?: number;
  modified: Date;
  created: Date;
  permissions: FilePermissions;
  metadata: FileMetadata;
}

interface FilePermissions {
  read: boolean;
  write: boolean;
  execute: boolean;
}

interface FileMetadata {
  extension?: string;
  mimeType?: string;
  thumbnailUrl?: string;
  isHidden: boolean;
  isSystem: boolean;
}
```

## 📁 File Types to Support

### Document Types
- **Text Files**: .txt, .md, .json, .xml, .csv
- **Code Files**: .js, .ts, .py, .java, .css, .html
- **Office Documents**: .pdf, .doc, .xls, .ppt
- **Configuration**: .env, .config, .yml, .ini

### Media Types
- **Images**: .jpg, .png, .gif, .svg, .webp
- **Audio**: .mp3, .wav, .ogg, .m4a
- **Video**: .mp4, .webm, .avi, .mov

### Archive Types
- **Compressed**: .zip, .rar, .tar, .gz, .7z

### System Types
- **Executables**: .exe, .app, .deb, .dmg
- **System Files**: .dll, .sys, .log

## 🎨 Design Requirements

### Layout
- **Three-panel Layout**: Tree view, main content, optional properties panel
- **Resizable Panels**: Adjustable panel sizes with splitters
- **Toolbar**: Action buttons and view mode toggles
- **Status Bar**: Selection info, item counts, operation progress

### Visual Design
- **File Icons**: Distinctive icons for different file types
- **Folder States**: Open/closed folder visual indicators
- **Selection Feedback**: Clear visual selection states
- **Drag Feedback**: Preview and drop zone indicators
- **Loading States**: Progress indicators for operations

### Accessibility
- **Screen Reader Support**: Proper ARIA labels and roles
- **Keyboard Navigation**: Complete keyboard-only operation
- **Focus Management**: Visible focus indicators
- **High Contrast**: Support for high contrast themes

## 🏆 Success Criteria

**Minimum Viable Product**:
- [ ] Navigate folder tree with expand/collapse
- [ ] Create, rename, delete files and folders
- [ ] Drag-and-drop file moving
- [ ] Context menu with basic actions
- [ ] Search functionality
- [ ] Multiple view modes (list, grid)

**Bar Raiser Level**:
- [ ] Multi-selection with keyboard modifiers
- [ ] Full keyboard navigation support
- [ ] Cut/copy/paste operations
- [ ] Bulk operations on selected items
- [ ] File preview panel
- [ ] Breadcrumb navigation
- [ ] Favorites/bookmarks system
- [ ] Recent files tracking
- [ ] Advanced search with filters
- [ ] Properties panel with metadata
- [ ] Virtual scrolling for large directories
- [ ] Background operations with progress
- [ ] Undo/redo for file operations

## 🔧 Bonus Features

- **Cloud Integration**: Connect to Google Drive, Dropbox, OneDrive
- **Collaboration**: Real-time collaborative file management
- **Version Control**: Git integration and file versioning
- **Compression**: Built-in zip/unzip functionality
- **File Sharing**: Generate shareable links and permissions
- **Thumbnails**: Image and video thumbnail generation
- **Tags**: File tagging and tag-based organization
- **Automation**: Folder watching and automated actions
- **Plugins**: Extensible plugin system for custom file types
- **Themes**: Multiple visual themes and customization

## ⌨️ Keyboard Shortcuts

| Action | Shortcut | Description |
|--------|----------|-------------|
| **Navigation** |
| ↑/↓ | Arrow keys | Navigate items |
| →/← | Arrow keys | Expand/collapse folders |
| Enter | Enter | Open file/folder |
| Backspace | Backspace | Go to parent folder |
| **Selection** |
| Ctrl+A | Cmd+A | Select all |
| Ctrl+Click | Cmd+Click | Toggle selection |
| Shift+Click | Shift+Click | Range selection |
| **Operations** |
| Ctrl+C | Cmd+C | Copy |
| Ctrl+V | Cmd+V | Paste |
| Ctrl+X | Cmd+X | Cut |
| Delete | Delete | Delete selected |
| F2 | F2 | Rename |
| Ctrl+N | Cmd+N | New file |
| Ctrl+Shift+N | Cmd+Shift+N | New folder |
| **Views** |
| Ctrl+1 | Cmd+1 | List view |
| Ctrl+2 | Cmd+2 | Grid view |
| Ctrl+3 | Cmd+3 | Detail view |

## 🚀 Getting Started

```bash
npm install
npm run dev
```

Begin by examining the mock file system data and building the basic tree navigation. Focus on getting the core file operations working before adding advanced features like multi-selection and keyboard shortcuts.

**Pro tip**: File managers are all about the details. Pay attention to edge cases, keyboard navigation, and performance with large directories!