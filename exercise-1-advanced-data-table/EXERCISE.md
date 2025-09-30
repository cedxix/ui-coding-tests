# Exercise 1: Advanced Data Table with Virtualization

## 🎯 Goals

Build a high-performance, feature-rich data table component that can handle large datasets efficiently. This exercise tests your ability to:

- Implement virtual scrolling for performance optimization
- Create complex filtering and sorting mechanisms
- Build responsive and accessible UI components
- Handle state management for large datasets
- Implement advanced UX patterns

## 📋 Requirements

### Core Features
1. **Virtual Scrolling**: Handle 10,000+ rows efficiently using `@tanstack/react-virtual`
2. **Multi-column Sorting**: Click headers to sort, support multiple sort criteria
3. **Advanced Filtering**:
   - Text search across all columns
   - Column-specific filters (dropdowns, date ranges, number ranges)
   - Filter combinations with AND/OR logic
4. **Column Management**:
   - Resizable columns
   - Show/hide columns
   - Reorderable columns (drag & drop)
5. **Row Selection**: Single and multi-select with keyboard support
6. **Export Functionality**: Export filtered/sorted data to CSV/JSON

### 🚀 Bar Raiser Challenges

**Performance & Scale**:
- Handle 50,000+ rows without performance degradation
- Implement lazy loading with progressive data fetching
- Add row grouping/aggregation functionality
- Memory-efficient cell rendering with cleanup

**Advanced UX**:
- Implement Excel-like keyboard navigation (arrow keys, Enter, Tab)
- Add inline editing with validation and undo/redo
- Context menus with bulk operations
- Sticky headers and columns
- Customizable row heights and cell templates

**State Management**:
- Implement URL-based state persistence (filters, sorting, pagination)
- Add real-time data updates simulation
- Implement optimistic updates for edits
- Advanced search with highlighting and regex support

## 💡 Tips

### Getting Started
1. Start with basic table structure and mock data
2. Implement virtual scrolling early - it affects all other features
3. Use `useCallback` and `useMemo` extensively for performance
4. Separate table logic into custom hooks

### Performance Considerations
- Virtual scrolling is crucial for large datasets
- Memoize cell renderers and column definitions
- Debounce filter inputs
- Use `React.memo` for table components
- Consider using a state management library for complex state

### Architecture Suggestions
```
src/
├── components/
│   ├── DataTable/
│   │   ├── DataTable.tsx           # Main table component
│   │   ├── VirtualizedRows.tsx     # Virtual scrolling logic
│   │   ├── TableHeader.tsx         # Header with sorting
│   │   ├── TableCell.tsx           # Individual cell component
│   │   ├── ColumnManager.tsx       # Column show/hide/reorder
│   │   └── FilterPanel.tsx         # Advanced filtering UI
│   └── Common/
│       ├── SearchInput.tsx
│       └── DropdownFilter.tsx
├── hooks/
│   ├── useTableData.tsx           # Data management
│   ├── useTableFilters.tsx        # Filter logic
│   ├── useTableSorting.tsx        # Sort logic
│   └── useVirtualization.tsx      # Virtual scrolling
├── types/
│   └── table.ts                   # TypeScript interfaces
└── data/
    └── mockData.ts                # Generated test data
```

### Testing Strategy
- Unit tests for filter/sort logic
- Performance tests with large datasets
- Accessibility tests with screen readers
- Visual regression tests for UI consistency

## 🎨 Design Requirements

- Clean, professional appearance
- Responsive design (mobile-friendly)
- Dark/light theme support
- Accessible (ARIA labels, keyboard navigation)
- Loading states and error handling
- Smooth animations and transitions

## 📊 Mock Data Structure

Each row should contain:
```typescript
interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  department: string;
  role: string;
  salary: number;
  startDate: Date;
  location: string;
  status: 'active' | 'inactive' | 'pending';
  performance: number; // 1-5 rating
  lastLogin: Date;
  projects: string[];
}
```

## 🏆 Success Criteria

**Minimum Viable Product**:
- [ ] Displays 10,000 rows with virtual scrolling
- [ ] Basic sorting and filtering
- [ ] Column resizing and hiding
- [ ] Row selection
- [ ] Export to CSV

**Bar Raiser Level**:
- [ ] Handles 50,000+ rows smoothly
- [ ] Advanced filtering with multiple criteria
- [ ] Inline editing with validation
- [ ] Keyboard navigation
- [ ] URL state persistence
- [ ] Real-time updates simulation
- [ ] Mobile responsive design
- [ ] Accessibility compliance

## 🔧 Bonus Features

- Implement table themes/customization
- Add print-friendly layouts
- Implement drag-and-drop row reordering
- Add data visualization (mini charts in cells)
- Implement advanced search with query language
- Add collaborative features (comments, annotations)

## 🚀 Getting Started

```bash
npm install
npm run dev
```

Start by examining the mock data in `src/data/mockData.ts` and building the basic table structure. Focus on getting virtual scrolling working first, then layer on additional features.

Remember: Performance is key! Always test with large datasets and profile your application.