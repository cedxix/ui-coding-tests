import React, { useState, useEffect } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  TrendingUp,
  TrendingDown,
  Minus,
  Clock,
  Download,
  Settings
} from 'lucide-react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { Metric, metricsSimulator, defaultHistoricalData, metricDefinitions } from '../../data/mockMetrics';

interface MetricCardProps {
  metric: Metric;
}

function MetricCard({ metric }: MetricCardProps) {
  const getTrendIcon = () => {
    switch (metric.trend) {
      case 'up':
        return <TrendingUp size={16} className="text-green-500" />;
      case 'down':
        return <TrendingDown size={16} className="text-red-500" />;
      default:
        return <Minus size={16} className="text-gray-500" />;
    }
  };

  const getTrendColor = () => {
    switch (metric.trend) {
      case 'up':
        return metric.category === 'performance' && metric.id !== 'conversion' ? 'text-red-500' : 'text-green-500';
      case 'down':
        return metric.category === 'performance' && metric.id !== 'conversion' ? 'text-green-500' : 'text-red-500';
      default:
        return 'text-gray-500';
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-sm font-medium text-gray-500">{metric.name}</h3>
        <div className="flex items-center space-x-1">
          {getTrendIcon()}
          <span className={`text-sm ${getTrendColor()}`}>
            {metric.changePercent > 0 ? '+' : ''}{metric.changePercent.toFixed(1)}%
          </span>
        </div>
      </div>
      <div className="flex items-baseline">
        <span className="text-2xl font-bold text-gray-900">
          {metric.unit === '$' && metric.unit}
          {metric.value.toLocaleString()}
          {metric.unit !== '$' && metric.unit}
        </span>
      </div>
      <div className="mt-2 text-xs text-gray-400">
        Last updated: {metric.timestamp.toLocaleTimeString()}
      </div>
    </div>
  );
}

interface TimeRangeOption {
  label: string;
  value: string;
  hours: number;
}

const timeRangeOptions: TimeRangeOption[] = [
  { label: '1H', value: '1h', hours: 1 },
  { label: '24H', value: '24h', hours: 24 },
  { label: '7D', value: '7d', hours: 168 },
  { label: '30D', value: '30d', hours: 720 }
];

export function Dashboard() {
  const [metrics, setMetrics] = useState<Metric[]>([]);
  const [isAutoRefresh, setIsAutoRefresh] = useState(true);
  const [selectedTimeRange, setSelectedTimeRange] = useState('24h');
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date());

  useEffect(() => {
    const unsubscribe = metricsSimulator.subscribe((newMetrics) => {
      setMetrics(newMetrics);
      setLastUpdated(new Date());
    });

    if (isAutoRefresh) {
      metricsSimulator.start(2000); // Update every 2 seconds
    } else {
      metricsSimulator.stop();
    }

    return unsubscribe;
  }, [isAutoRefresh]);

  const toggleAutoRefresh = () => {
    setIsAutoRefresh(!isAutoRefresh);
  };

  const handleRefresh = () => {
    // Force a refresh by restarting the simulator
    metricsSimulator.stop();
    metricsSimulator.start(2000);
  };

  // Group metrics by category
  const metricsByCategory = metrics.reduce((acc, metric) => {
    if (!acc[metric.category]) {
      acc[metric.category] = [];
    }
    acc[metric.category].push(metric);
    return acc;
  }, {} as Record<string, Metric[]>);

  // Get chart data for revenue metric
  const revenueData = defaultHistoricalData['revenue']?.slice(-20).map(point => ({
    time: point.timestamp.toLocaleTimeString(),
    value: point.value
  })) || [];

  // Get chart data for users metric
  const usersData = defaultHistoricalData['users']?.slice(-20).map(point => ({
    time: point.timestamp.toLocaleTimeString(),
    value: point.value
  })) || [];

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Real-time Dashboard</h1>
            <p className="text-gray-600 mt-1">
              Live metrics and analytics dashboard
            </p>
          </div>

          <div className="flex items-center space-x-4">
            {/* Time Range Selector */}
            <div className="flex space-x-1 bg-white rounded-lg p-1 shadow-sm">
              {timeRangeOptions.map((option) => (
                <button
                  key={option.value}
                  onClick={() => setSelectedTimeRange(option.value)}
                  className={`px-3 py-1 text-sm rounded-md transition-colors ${
                    selectedTimeRange === option.value
                      ? 'bg-blue-100 text-blue-700'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>

            {/* Controls */}
            <div className="flex items-center space-x-2">
              <button
                onClick={toggleAutoRefresh}
                className={`p-2 rounded-lg border transition-colors ${
                  isAutoRefresh
                    ? 'bg-green-50 border-green-200 text-green-700'
                    : 'bg-white border-gray-200 text-gray-600'
                }`}
                title={isAutoRefresh ? 'Pause auto-refresh' : 'Start auto-refresh'}
              >
                {isAutoRefresh ? <Pause size={16} /> : <Play size={16} />}
              </button>

              <button
                onClick={handleRefresh}
                className="p-2 rounded-lg border border-gray-200 bg-white text-gray-600 hover:text-gray-900 transition-colors"
                title="Refresh now"
              >
                <RotateCcw size={16} />
              </button>

              <button className="p-2 rounded-lg border border-gray-200 bg-white text-gray-600 hover:text-gray-900 transition-colors">
                <Download size={16} />
              </button>

              <button className="p-2 rounded-lg border border-gray-200 bg-white text-gray-600 hover:text-gray-900 transition-colors">
                <Settings size={16} />
              </button>
            </div>
          </div>
        </div>

        {/* Status Bar */}
        <div className="bg-white p-4 rounded-lg shadow-sm border mb-6 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div className={`w-2 h-2 rounded-full ${isAutoRefresh ? 'bg-green-400' : 'bg-red-400'}`}></div>
              <span className="text-sm text-gray-600">
                {isAutoRefresh ? 'Live' : 'Paused'}
              </span>
            </div>
            <div className="flex items-center space-x-2 text-gray-500">
              <Clock size={14} />
              <span className="text-sm">
                Last updated: {lastUpdated.toLocaleTimeString()}
              </span>
            </div>
          </div>
          <div className="text-sm text-gray-500">
            {metrics.length} metrics • {selectedTimeRange} view
          </div>
        </div>

        {/* Metrics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {metrics.map((metric) => (
            <MetricCard key={metric.id} metric={metric} />
          ))}
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Revenue Chart */}
          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Revenue Trend</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={revenueData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="time" />
                  <YAxis />
                  <Tooltip
                    formatter={(value: any) => [`$${value.toLocaleString()}`, 'Revenue']}
                  />
                  <Line
                    type="monotone"
                    dataKey="value"
                    stroke="#2563eb"
                    strokeWidth={2}
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Users Chart */}
          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Active Users</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={usersData.slice(-10)}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="time" />
                  <YAxis />
                  <Tooltip
                    formatter={(value: any) => [value.toLocaleString(), 'Users']}
                  />
                  <Bar dataKey="value" fill="#10b981" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Instructions */}
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">🎯 Your Mission</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold text-gray-800 mb-2">Core Features to Implement:</h4>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>✅ Real-time metric updates (basic implementation provided)</li>
                <li>🔲 Advanced chart interactions (zoom, pan, drill-down)</li>
                <li>🔲 Customizable dashboard layout (drag & drop)</li>
                <li>🔲 Alert system with threshold monitoring</li>
                <li>🔲 Data export functionality</li>
                <li>🔲 Historical data playback</li>
                <li>🔲 Mobile responsive design</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-gray-800 mb-2">Bar Raiser Challenges:</h4>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>🔲 Handle 100+ updates/second smoothly</li>
                <li>🔲 WebWorker integration for heavy calculations</li>
                <li>🔲 Advanced filtering and data aggregation</li>
                <li>🔲 Multiple dashboard themes</li>
                <li>🔲 Keyboard shortcuts for power users</li>
                <li>🔲 Offline support with data caching</li>
                <li>🔲 Multi-user collaborative features</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}