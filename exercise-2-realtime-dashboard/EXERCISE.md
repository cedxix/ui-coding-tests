# Exercise 2: Real-time Dashboard with WebSocket Simulation

## 🎯 Goals

Build a comprehensive real-time dashboard that displays live metrics, charts, and data updates. This exercise tests your ability to:

- Handle real-time data streams and updates
- Create responsive and interactive data visualizations
- Manage complex application state with live data
- Implement efficient re-rendering strategies
- Build a professional dashboard UI/UX

## 📋 Requirements

### Core Features
1. **Real-time Data Stream**: Simulate WebSocket connections with live data updates
2. **Interactive Charts**: Multiple chart types (line, bar, pie, area) with hover/click interactions
3. **Metrics Cards**: KPI cards with trend indicators and sparklines
4. **Data Grid**: Live updating table with filtering and sorting
5. **Time Range Controls**: Switch between different time periods (1h, 24h, 7d, 30d)
6. **Auto-refresh Toggle**: Enable/disable automatic data updates
7. **Export Functionality**: Export charts and data to various formats

### 🚀 Bar Raiser Challenges

**Performance & Scale**:
- Handle 100+ simultaneous metric updates per second without UI lag
- Implement efficient data buffering and cleanup strategies
- Add WebWorker support for heavy calculations
- Optimize chart rendering with canvas/WebGL for large datasets
- Implement data aggregation for different time ranges

**Advanced Features**:
- **Alert System**: Configurable alerts with thresholds and notifications
- **Dashboard Customization**: Drag-and-drop layout with resizable widgets
- **Data Drill-down**: Click charts to view detailed breakdowns
- **Historical Playback**: Scrub through historical data with timeline controls
- **Multi-user Sync**: Simulate multiple users viewing the same dashboard
- **Offline Support**: Cache data and show last known state when disconnected

**Professional Polish**:
- **Theme System**: Multiple dashboard themes (dark, light, high-contrast)
- **Responsive Design**: Fully functional on mobile and tablet
- **Keyboard Shortcuts**: Power-user keyboard navigation
- **Loading States**: Sophisticated loading animations and skeleton screens
- **Error Handling**: Graceful error recovery and user feedback

## 💡 Tips

### Getting Started
1. Start with basic metric cards and a simple line chart
2. Implement the data simulation layer first
3. Focus on clean separation between data layer and UI components
4. Use React Context or a state management library for shared state

### Real-time Data Strategy
```typescript
// Example WebSocket simulation
class MetricsSimulator {
  private subscribers = new Set<(data: MetricUpdate) => void>();
  private interval: NodeJS.Timeout;

  start() {
    this.interval = setInterval(() => {
      this.generateAndBroadcast();
    }, 1000);
  }

  private generateAndBroadcast() {
    const update = this.generateMetricUpdate();
    this.subscribers.forEach(callback => callback(update));
  }
}
```

### Performance Considerations
- Use `useMemo` and `useCallback` extensively
- Implement virtual scrolling for large data tables
- Debounce rapid updates to prevent excessive re-renders
- Consider using libraries like Zustand or Redux Toolkit for state management
- Use `React.memo` for expensive chart components

### Architecture Suggestions
```
src/
├── components/
│   ├── Dashboard/
│   │   ├── Dashboard.tsx           # Main dashboard layout
│   │   ├── MetricCard.tsx          # Individual KPI cards
│   │   ├── ChartWidget.tsx         # Reusable chart component
│   │   └── DataGrid.tsx            # Live updating table
│   ├── Charts/
│   │   ├── LineChart.tsx           # Time series charts
│   │   ├── BarChart.tsx            # Categorical data
│   │   ├── PieChart.tsx            # Distribution charts
│   │   └── SparklineChart.tsx      # Inline mini charts
│   └── Controls/
│       ├── TimeRangeSelector.tsx   # Time period controls
│       ├── RefreshControls.tsx     # Auto-refresh settings
│       └── FilterPanel.tsx         # Data filtering
├── hooks/
│   ├── useRealTimeData.tsx         # WebSocket simulation
│   ├── useMetrics.tsx              # Metrics state management
│   ├── useChartData.tsx            # Chart data processing
│   └── useTimeRange.tsx            # Time range logic
├── services/
│   ├── metricsSimulator.ts         # Data generation
│   ├── dataAggregator.ts           # Time-based aggregation
│   └── alertManager.ts             # Alert logic
├── types/
│   ├── metrics.ts                  # Metric interfaces
│   └── dashboard.ts                # Dashboard configuration
└── data/
    └── mockMetrics.ts              # Historical data generation
```

## 📊 Data Types

### Core Metrics
```typescript
interface Metric {
  id: string;
  name: string;
  value: number;
  unit: string;
  timestamp: Date;
  category: 'performance' | 'business' | 'system' | 'user';
  trend: 'up' | 'down' | 'stable';
  changePercent: number;
}

interface ChartDataPoint {
  timestamp: Date;
  value: number;
  metadata?: Record<string, any>;
}

interface Alert {
  id: string;
  metricId: string;
  threshold: number;
  condition: 'above' | 'below' | 'equals';
  severity: 'low' | 'medium' | 'high' | 'critical';
  message: string;
  active: boolean;
  triggeredAt?: Date;
}
```

### Dashboard Widgets
- **Revenue Metrics**: Total revenue, conversion rate, average order value
- **Performance Metrics**: Page load time, API response time, error rate
- **User Metrics**: Active users, new signups, session duration
- **System Metrics**: CPU usage, memory usage, disk I/O, network traffic
- **Business KPIs**: Customer satisfaction, churn rate, retention rate

## 🎨 Design Requirements

### Visual Design
- Professional, clean interface with consistent spacing
- Color-coded metrics (green for good, red for alerts, etc.)
- Smooth animations and transitions
- Responsive grid layout that adapts to screen size
- Dark and light theme support

### User Experience
- Intuitive navigation and controls
- Clear visual hierarchy
- Loading states for all async operations
- Error states with helpful messages
- Accessibility compliance (ARIA labels, keyboard navigation)

### Chart Requirements
- Interactive tooltips with detailed information
- Zoom and pan capabilities for time series
- Legend toggle functionality
- Multiple chart types in a single view
- Export options (PNG, SVG, PDF, CSV)

## 🏆 Success Criteria

**Minimum Viable Product**:
- [ ] 5+ real-time metrics with live updates
- [ ] 3+ chart types displaying live data
- [ ] Time range selector (1h, 24h, 7d, 30d)
- [ ] Auto-refresh controls
- [ ] Responsive design
- [ ] Basic error handling

**Bar Raiser Level**:
- [ ] Handles 100+ updates/second smoothly
- [ ] Customizable dashboard layout
- [ ] Alert system with notifications
- [ ] Historical data playback
- [ ] Advanced filtering and drill-down
- [ ] WebWorker integration
- [ ] Offline support
- [ ] Keyboard shortcuts
- [ ] Multiple themes
- [ ] Mobile-optimized experience

## 🔧 Bonus Features

- **Collaborative Features**: Multiple user cursors, shared dashboard state
- **AI Integration**: Anomaly detection, predictive analytics
- **Advanced Visualizations**: Heatmaps, treemaps, sankey diagrams
- **Report Generation**: Automated PDF reports with charts
- **API Integration**: Connect to real external APIs
- **Data Export**: Advanced export options with scheduling
- **White-label Support**: Customizable branding and themes

## 🚀 Getting Started

```bash
npm install
npm run dev
```

Begin by examining the mock data in `src/data/mockMetrics.ts` and building basic metric cards. Focus on establishing the real-time data flow before adding complex visualizations.

**Pro tip**: Start simple and layer on complexity. A working basic dashboard is better than a broken complex one!