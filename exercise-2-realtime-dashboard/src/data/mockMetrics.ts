export interface Metric {
  id: string;
  name: string;
  value: number;
  unit: string;
  timestamp: Date;
  category: 'performance' | 'business' | 'system' | 'user';
  trend: 'up' | 'down' | 'stable';
  changePercent: number;
}

export interface ChartDataPoint {
  timestamp: Date;
  value: number;
  metadata?: Record<string, any>;
}

export interface Alert {
  id: string;
  metricId: string;
  threshold: number;
  condition: 'above' | 'below' | 'equals';
  severity: 'low' | 'medium' | 'high' | 'critical';
  message: string;
  active: boolean;
  triggeredAt?: Date;
}

// Metric definitions
export const metricDefinitions = [
  {
    id: 'revenue',
    name: 'Total Revenue',
    unit: '$',
    category: 'business' as const,
    baseValue: 125000,
    volatility: 0.1
  },
  {
    id: 'users',
    name: 'Active Users',
    unit: '',
    category: 'user' as const,
    baseValue: 15420,
    volatility: 0.15
  },
  {
    id: 'conversion',
    name: 'Conversion Rate',
    unit: '%',
    category: 'business' as const,
    baseValue: 3.42,
    volatility: 0.08
  },
  {
    id: 'loadTime',
    name: 'Avg Load Time',
    unit: 'ms',
    category: 'performance' as const,
    baseValue: 847,
    volatility: 0.2
  },
  {
    id: 'errorRate',
    name: 'Error Rate',
    unit: '%',
    category: 'performance' as const,
    baseValue: 0.23,
    volatility: 0.3
  },
  {
    id: 'cpuUsage',
    name: 'CPU Usage',
    unit: '%',
    category: 'system' as const,
    baseValue: 67.5,
    volatility: 0.25
  },
  {
    id: 'memoryUsage',
    name: 'Memory Usage',
    unit: '%',
    category: 'system' as const,
    baseValue: 73.2,
    volatility: 0.15
  },
  {
    id: 'signups',
    name: 'New Signups',
    unit: '',
    category: 'user' as const,
    baseValue: 142,
    volatility: 0.3
  }
];

// Generate historical data for charts
export function generateHistoricalData(
  metricId: string,
  hours: number = 24,
  interval: number = 5 // minutes
): ChartDataPoint[] {
  const metric = metricDefinitions.find(m => m.id === metricId);
  if (!metric) return [];

  const data: ChartDataPoint[] = [];
  const now = new Date();
  const points = (hours * 60) / interval;

  for (let i = points; i >= 0; i--) {
    const timestamp = new Date(now.getTime() - (i * interval * 60 * 1000));

    // Generate realistic values with trends
    const timeProgress = (points - i) / points;
    let trendFactor = 1;

    // Add some realistic trends
    if (metricId === 'revenue') {
      // Revenue grows during business hours
      const hour = timestamp.getHours();
      trendFactor = hour >= 9 && hour <= 17 ? 1.2 : 0.8;
    } else if (metricId === 'users') {
      // Users peak in afternoon
      const hour = timestamp.getHours();
      trendFactor = Math.sin((hour / 24) * Math.PI * 2) * 0.3 + 1;
    } else if (metricId === 'loadTime') {
      // Load time increases with user load
      trendFactor = 1 + (timeProgress * 0.3);
    }

    const randomFactor = 1 + (Math.random() - 0.5) * metric.volatility;
    const value = metric.baseValue * trendFactor * randomFactor;

    data.push({
      timestamp,
      value: parseFloat(value.toFixed(2)),
      metadata: {
        hour: timestamp.getHours(),
        dayOfWeek: timestamp.getDay()
      }
    });
  }

  return data;
}

// Real-time data simulator
export class MetricsSimulator {
  private subscribers = new Set<(metrics: Metric[]) => void>();
  private interval: NodeJS.Timeout | null = null;
  private lastValues: Record<string, number> = {};
  private isRunning = false;

  constructor() {
    // Initialize last values
    metricDefinitions.forEach(metric => {
      this.lastValues[metric.id] = metric.baseValue;
    });
  }

  start(updateInterval: number = 2000) {
    if (this.isRunning) return;

    this.isRunning = true;
    this.interval = setInterval(() => {
      this.generateAndBroadcast();
    }, updateInterval);
  }

  stop() {
    if (this.interval) {
      clearInterval(this.interval);
      this.interval = null;
    }
    this.isRunning = false;
  }

  subscribe(callback: (metrics: Metric[]) => void) {
    this.subscribers.add(callback);

    // Send initial data
    callback(this.generateCurrentMetrics());

    return () => {
      this.subscribers.delete(callback);
    };
  }

  private generateCurrentMetrics(): Metric[] {
    return metricDefinitions.map(def => {
      const previousValue = this.lastValues[def.id];

      // Generate new value with some momentum
      const momentum = 0.7; // How much previous value influences new value
      const randomChange = (Math.random() - 0.5) * def.volatility * 2;
      const targetValue = def.baseValue * (1 + randomChange);
      const newValue = (previousValue * momentum) + (targetValue * (1 - momentum));

      this.lastValues[def.id] = newValue;

      // Calculate trend
      const changePercent = ((newValue - previousValue) / previousValue) * 100;
      let trend: 'up' | 'down' | 'stable' = 'stable';

      if (Math.abs(changePercent) > 0.5) {
        trend = changePercent > 0 ? 'up' : 'down';
      }

      return {
        id: def.id,
        name: def.name,
        value: parseFloat(newValue.toFixed(2)),
        unit: def.unit,
        timestamp: new Date(),
        category: def.category,
        trend,
        changePercent: parseFloat(changePercent.toFixed(2))
      };
    });
  }

  private generateAndBroadcast() {
    const metrics = this.generateCurrentMetrics();
    this.subscribers.forEach(callback => callback(metrics));
  }
}

// Create singleton instance
export const metricsSimulator = new MetricsSimulator();

// Generate sample alerts
export const sampleAlerts: Alert[] = [
  {
    id: 'alert-1',
    metricId: 'errorRate',
    threshold: 1.0,
    condition: 'above',
    severity: 'high',
    message: 'Error rate is above acceptable threshold',
    active: false
  },
  {
    id: 'alert-2',
    metricId: 'loadTime',
    threshold: 1000,
    condition: 'above',
    severity: 'medium',
    message: 'Page load time is slower than expected',
    active: false
  },
  {
    id: 'alert-3',
    metricId: 'cpuUsage',
    threshold: 80,
    condition: 'above',
    severity: 'critical',
    message: 'CPU usage is critically high',
    active: false
  }
];

// Export default historical data for each metric
export const defaultHistoricalData = metricDefinitions.reduce((acc, metric) => {
  acc[metric.id] = generateHistoricalData(metric.id, 24, 5);
  return acc;
}, {} as Record<string, ChartDataPoint[]>);