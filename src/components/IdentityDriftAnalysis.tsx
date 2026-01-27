import { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { TrendingDown, AlertTriangle, Loader2 } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { fetchEngagementLogs } from '../lib/database';

interface DayData {
  day: string;
  ideal: number;
  actual: number;
  gap: number;
}

export function IdentityDriftAnalysis() {
  const { user } = useAuth();
  const [data, setData] = useState<DayData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      loadEngagementData();
    }
  }, [user]);

  const loadEngagementData = async () => {
    if (!user) return;

    try {
      setLoading(true);

      // Fetch last 7 days of engagement logs
      const logs = await fetchEngagementLogs(user.id);
      
      // Calculate data for last 7 days
      const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
      const today = new Date();
      const chartData: DayData[] = [];

      for (let i = 6; i >= 0; i--) {
        const date = new Date(today);
        date.setDate(date.getDate() - i);
        const dayName = dayNames[date.getDay()];
        
        // Filter logs for this day
        const dayLogs = logs.filter(log => {
          const logDate = new Date(log.logged_at);
          return logDate.toDateString() === date.toDateString();
        });

        // Calculate actual hours (estimate: each log = 0.5 hours)
        const actual = dayLogs.length * 0.5;
        
        // Ideal hours (weekend = 6, weekday = 4)
        const ideal = date.getDay() === 0 || date.getDay() === 6 ? 6 : 4;
        
        // Calculate gap
        const gap = Math.max(0, ideal - actual);

        chartData.push({
          day: dayName,
          ideal,
          actual: parseFloat(actual.toFixed(1)),
          gap: parseFloat(gap.toFixed(1)),
        });
      }

      setData(chartData);
    } catch (error) {
      console.error('Error loading engagement data:', error);
      // Set default data on error
      setData([
        { day: 'Mon', ideal: 4, actual: 0, gap: 4 },
        { day: 'Tue', ideal: 4, actual: 0, gap: 4 },
        { day: 'Wed', ideal: 4, actual: 0, gap: 4 },
        { day: 'Thu', ideal: 4, actual: 0, gap: 4 },
        { day: 'Fri', ideal: 4, actual: 0, gap: 4 },
        { day: 'Sat', ideal: 6, actual: 0, gap: 6 },
        { day: 'Sun', ideal: 6, actual: 0, gap: 6 }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const totalGap = data.reduce((sum, item) => sum + item.gap, 0);
  const avgGap = data.length > 0 ? (totalGap / data.length).toFixed(1) : '0.0';

  if (loading) {
    return (
      <div className="bg-white/40 backdrop-blur-sm rounded-2xl p-6 border border-white/30 h-full flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-purple-600" />
      </div>
    );
  }

  return (
    <div className="bg-white/40 backdrop-blur-sm rounded-2xl p-6 border border-white/30 h-full">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-xl font-bold text-gray-900">Identity Drift Analysis</h3>
          <p className="text-sm text-gray-600 mt-1">Weekly passion engagement vs. ideal schedule</p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-orange-100 rounded-lg">
          <AlertTriangle className="w-5 h-5 text-orange-600" />
          <div>
            <div className="text-xs text-orange-600">Avg Gap</div>
            <div className="text-lg font-bold text-orange-700">{avgGap}h</div>
          </div>
        </div>
      </div>

      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="day" stroke="#6b7280" />
            <YAxis stroke="#6b7280" label={{ value: 'Hours', angle: -90, position: 'insideLeft' }} />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: 'rgba(255, 255, 255, 0.95)', 
                border: '1px solid #e5e7eb',
                borderRadius: '8px',
                padding: '8px'
              }}
            />
            <Legend />
            <Bar dataKey="ideal" name="Ideal Hobby Schedule" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
            <Bar dataKey="actual" name="Actual Routine Hours" fill="#06b6d4" radius={[4, 4, 0, 0]} />
            <Bar dataKey="gap" name="Gap (Passion Loss)" fill="#f97316" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-xl flex items-start gap-3">
        <TrendingDown className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
        <div>
          <h4 className="font-semibold text-red-900 text-sm">
            {parseFloat(avgGap) > 3 ? 'Silent Passion Loss Detected' : parseFloat(avgGap) > 1 ? 'Moderate Drift Detected' : 'Healthy Engagement'}
          </h4>
          <p className="text-red-700 text-sm mt-1">
            {parseFloat(avgGap) > 3 
              ? `You're averaging ${avgGap} hours below your ideal hobby schedule. This gap indicates declining engagement with your creative identity.`
              : parseFloat(avgGap) > 1
              ? `You're averaging ${avgGap} hours below your ideal hobby schedule. Consider scheduling more passion time.`
              : `Great job! You're maintaining healthy engagement with your passions. Keep it up!`
            }
          </p>
        </div>
      </div>
    </div>
  );
}
