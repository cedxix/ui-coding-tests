# UI Coding Tests - Advanced React Exercises

A comprehensive collection of challenging React coding exercises designed to test advanced frontend development skills. Each exercise is a complete project with its own Vite setup, dependencies, and detailed requirements.

## 🎯 Overview

These exercises are designed for experienced React developers looking to demonstrate their skills in:

- **Performance Optimization**: Virtual scrolling, efficient re-rendering, memory management
- **Complex State Management**: Real-time data, optimistic updates, conflict resolution
- **Advanced Interactions**: Drag-and-drop, keyboard navigation, accessibility
- **Professional UI/UX**: Responsive design, themes, animations
- **Real-world Patterns**: File management, form building, data visualization

## 📁 Exercise Structure

```
ui-coding-tests/
├── exercise-1-advanced-data-table/     # Virtual scrolling & data management
├── exercise-2-realtime-dashboard/      # Real-time data & WebSocket simulation
├── exercise-3-form-builder/            # Drag-and-drop & dynamic forms
├── exercise-4-file-manager/            # Complex hierarchical data & operations
├── exercise-5-chat-application/        # Real-time communication & state sync
└── README.md                           # This file
```

## 🚀 Quick Start

Each exercise is a standalone project. To get started:

```bash
# Choose an exercise
cd exercise-1-advanced-data-table

# Install dependencies
npm install

# Start development server
npm run dev
```

## 📊 Exercise Details

### Exercise 1: Advanced Data Table
**Difficulty**: ⭐⭐⭐⭐
**Focus**: Performance, Virtualization, Complex Filtering

Build a high-performance data table that can handle 50,000+ rows with:
- Virtual scrolling with `@tanstack/react-virtual`
- Advanced filtering and sorting
- Column management (resize, reorder, hide/show)
- Row selection and bulk operations
- Export functionality

**Key Skills**: Performance optimization, virtual scrolling, state management

---

### Exercise 2: Real-time Dashboard
**Difficulty**: ⭐⭐⭐⭐⭐
**Focus**: Real-time Data, Charts, WebSocket Simulation

Create a live metrics dashboard with:
- Real-time data updates (100+ metrics/second)
- Interactive charts with Recharts
- Customizable layout with drag-and-drop
- Alert system with thresholds
- Time-range controls and historical data

**Key Skills**: Real-time updates, data visualization, performance under load

---

### Exercise 3: Drag-and-Drop Form Builder
**Difficulty**: ⭐⭐⭐⭐⭐
**Focus**: Drag-and-Drop, Dynamic Components, Form Validation

Build a visual form builder similar to TypeForm:
- Drag components from palette to canvas
- 15+ field types with validation
- Conditional logic and dependent fields
- Real-time preview and JSON export
- Multi-step forms and templates

**Key Skills**: Complex drag-and-drop, dynamic component generation, form handling

---

### Exercise 4: File Manager
**Difficulty**: ⭐⭐⭐⭐
**Focus**: Hierarchical Data, Keyboard Navigation, Complex Interactions

Create a file explorer interface like VS Code:
- Tree navigation with lazy loading
- Multi-selection and bulk operations
- Context menus and keyboard shortcuts
- Drag-and-drop file operations
- Search and multiple view modes

**Key Skills**: Tree structures, keyboard accessibility, complex state updates

---

### Exercise 5: Real-time Chat Application
**Difficulty**: ⭐⭐⭐⭐⭐
**Focus**: Real-time Communication, State Synchronization, Rich Interactions

Build a Slack-like chat application:
- Real-time messaging with WebSocket simulation
- Multiple channels and direct messages
- Rich text formatting and file sharing
- Typing indicators and presence system
- Message threads and reactions

**Key Skills**: Real-time state sync, optimistic updates, complex messaging UI

## 🏆 Evaluation Criteria

### Technical Excellence
- **Code Quality**: Clean, maintainable, well-structured code
- **Performance**: Efficient rendering, memory usage, and user interactions
- **Architecture**: Proper separation of concerns, reusable components
- **TypeScript**: Proper typing, interfaces, and type safety
- **Testing**: Unit tests for complex logic (bonus points)

### User Experience
- **Responsiveness**: Works well on desktop, tablet, and mobile
- **Accessibility**: Keyboard navigation, screen reader support, ARIA labels
- **Visual Design**: Professional appearance, consistent spacing, smooth animations
- **Error Handling**: Graceful error states and user feedback
- **Loading States**: Appropriate loading indicators and skeleton screens

### Advanced Features (Bar Raisers)
- **Performance at Scale**: Handles large datasets without degradation
- **Offline Support**: Works without network connection
- **Keyboard Shortcuts**: Power-user keyboard navigation
- **Customization**: Themes, user preferences, layout options
- **Real-time Features**: Live updates, collaborative editing

## 💡 Tips for Success

### Getting Started
1. **Read the entire exercise** before writing any code
2. **Start with the core features** - get the basics working first
3. **Focus on one exercise** - don't try to do them all at once
4. **Plan your architecture** - sketch out components and data flow

### Technical Approach
- **Use TypeScript effectively** - proper interfaces and type safety
- **Optimize early** - consider performance from the beginning
- **Test as you go** - verify functionality works correctly
- **Handle edge cases** - empty states, errors, loading states

### Standing Out
- **Go beyond requirements** - implement bar raiser features
- **Polish the details** - smooth animations, perfect spacing
- **Document your decisions** - explain complex code and trade-offs
- **Show your process** - commit frequently with good messages

## 🛠️ Technology Stack

### Core Technologies
- **React 18+** with TypeScript
- **Vite** for build tooling
- **Modern CSS** (CSS Modules, Styled Components, or Tailwind)

### Suggested Libraries
- **@tanstack/react-virtual** - Virtual scrolling
- **@dnd-kit** - Drag and drop interactions
- **Recharts** - Data visualization
- **React Hook Form** - Form management
- **Date-fns** - Date manipulation
- **Lucide React** - Icons

### Advanced Additions (Optional)
- **React Query/SWR** - Data fetching and caching
- **Zustand/Redux Toolkit** - State management
- **Framer Motion** - Animations
- **React Testing Library** - Testing
- **Storybook** - Component documentation

## ⚡ Performance Expectations

Each exercise should handle realistic scale:

- **Data Table**: 50,000+ rows without lag
- **Dashboard**: 100+ metric updates per second
- **Form Builder**: 100+ form fields
- **File Manager**: 10,000+ files in a directory
- **Chat**: 1,000+ messages with real-time updates

## 🎨 Design Guidelines

### Visual Design
- Clean, modern interface with consistent spacing
- Professional color scheme (avoid bright/neon colors)
- Smooth animations and transitions
- Clear visual hierarchy and typography

### User Experience
- Intuitive navigation and controls
- Helpful loading states and error messages
- Responsive design for all screen sizes
- Accessible to users with disabilities

### Code Style
- Consistent naming conventions
- Clear component structure
- Appropriate comments for complex logic
- Clean git history with meaningful commits

## 📝 Submission Guidelines

### What to Include
1. **Working code** with all features implemented
2. **README** explaining your approach and decisions
3. **Setup instructions** to run the project locally
4. **Demo** or screenshots showing key features

### What We Look For
- **Completeness**: Did you implement the core requirements?
- **Quality**: Is the code clean, performant, and well-structured?
- **UX**: Is the interface intuitive and polished?
- **Advanced Features**: Did you implement bar raiser challenges?

## 🤝 Support

Each exercise includes:
- **Detailed requirements** with core and advanced features
- **Architecture suggestions** and best practices
- **Mock data** and starter components
- **Performance guidelines** and optimization tips

## 📈 Difficulty Progression

**Recommended Order**:
1. **Data Table** - Start here for performance fundamentals
2. **File Manager** - Build on state management skills
3. **Dashboard** - Add real-time data handling
4. **Form Builder** - Master complex interactions
5. **Chat App** - Combine all skills for the ultimate challenge

## 🔗 Additional Resources

- [React Performance Patterns](https://kentcdodds.com/blog/react-performance)
- [Accessible React Components](https://www.a11yproject.com/)
- [TypeScript React Patterns](https://react-typescript-cheatsheet.netlify.app/)
- [Testing React Applications](https://testing-library.com/docs/react-testing-library/intro/)

---

**Good luck!** These exercises are designed to be challenging but rewarding. Take your time, focus on quality over speed, and don't hesitate to implement creative solutions. Show us what you can build! 🚀