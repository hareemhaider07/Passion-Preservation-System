import { useState } from 'react';
import { LineChart, Line, ResponsiveContainer } from 'recharts';
import { TrendingUp, TrendingDown, Minus, AlertCircle, CheckCircle, X } from 'lucide-react';
import { EngagementModal } from './EngagementModal';

interface Passion {
  id: number;
  name: string;
  category: string;
  health: number;
  status: string;
  trend: string;
  last_engaged_at: string | null;
  data: Array<{ day: string; value: number }>;
}

interface DynamicPassionGridProps {
  passions: Passion[];
  onLogEngagement: (id: number, satisfactionLevel: number, durationMinutes: number) => Promise<void>;
  onRemovePassion: (id: number) => Promise<void>;
}

export function DynamicPassionGrid({ passions, onLogEngagement, onRemovePassion }: DynamicPassionGridProps) {
  const [selectedPassion, setSelectedPassion] = useState<Passion | null>(null);

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'growing':
        return <TrendingUp className="w-4 h-4 text-green-600" />;
      case 'declining':
        return <TrendingDown className="w-4 h-4 text-orange-600" />;
      case 'critical':
        return <AlertCircle className="w-4 h-4 text-red-600" />;
      default:
        return <Minus className="w-4 h-4 text-blue-600" />;
    }
  };

  const getHealthColor = (health: number) => {
    if (health >= 90) return 'text-green-600';
    if (health >= 70) return 'text-blue-600';
    if (health >= 50) return 'text-orange-600';
    return 'text-red-600';
  };

  const getStrokeColor = (trend: string) => {
    switch (trend) {
      case 'growing':
        return '#10b981';
      case 'declining':
        return '#f97316';
      case 'critical':
        return '#ef4444';
      default:
        return '#3b82f6';
    }
  };

  const getWarningMessage = (passion: Passion) => {
    const daysAgo = passion.last_engaged_at 
      ? Math.floor((new Date().getTime() - new Date(passion.last_engaged_at).getTime()) / (1000 * 60 * 60 * 24))
      : 999;
    
    if (passion.trend === 'critical') {
      return `⚠️ Critical: Risk of identity drift detected. ${daysAgo > 365 ? 'Never engaged' : `${daysAgo} days without engagement`}.`;
    }
    if (passion.trend === 'declining') {
      return `📉 Declining: Passion health dropping. ${daysAgo > 365 ? 'Never engaged' : `${daysAgo} days since last activity`}.`;
    }
    if (passion.trend === 'growing') {
      return `✨ Thriving: Excellent engagement! Keep nurturing this passion.`;
    }
    return `✓ Stable: Maintaining healthy engagement levels.`;
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'THRIVING':
        return 'bg-green-100 text-green-700 border-green-300';
      case 'ACTIVE':
        return 'bg-blue-100 text-blue-700 border-blue-300';
      case 'AT RISK':
        return 'bg-red-100 text-red-700 border-red-300';
      case 'NEW':
        return 'bg-purple-100 text-purple-700 border-purple-300';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-300';
    }
  };

  return (
    <div className="bg-white/40 backdrop-blur-sm rounded-2xl p-6 border border-white/30">
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-gray-900">Dynamic Passion Grid</h3>
        <p className="text-sm text-gray-600 mt-1">Real-time behavioral health tracking with AI decay detection</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {passions.map((passion) => (
          <div
            key={passion.id}
            className={`bg-white/80 rounded-2xl p-6 border-2 transition-all hover:shadow-xl relative ${
              passion.trend === 'critical' ? 'border-red-300 shadow-red-200/50' :
              passion.trend === 'declining' ? 'border-orange-300 shadow-orange-200/50' :
              passion.trend === 'growing' ? 'border-green-300 shadow-green-200/50' :
              'border-blue-300 shadow-blue-200/50'
            }`}
          >
            {/* Remove button */}
            <button 
              onClick={() => onRemovePassion(passion.id)}
              className="absolute top-4 right-4 w-7 h-7 rounded-full bg-red-100 hover:bg-red-200 flex items-center justify-center transition-colors z-10"
            >
              <X className="w-4 h-4 text-red-600" />
            </button>

            {/* Header */}
            <div className="mb-4">
              <div className="flex items-center gap-2 mb-2">
                <h4 className="text-xl font-bold text-gray-900">{passion.name}</h4>
                {getTrendIcon(passion.trend)}
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-gray-600 bg-gray-100 px-2 py-1 rounded-full">
                  {passion.category}
                </span>
                <span className={`text-xs font-medium px-2 py-1 rounded-full border ${getStatusBadge(passion.status)}`}>
                  {passion.status}
                </span>
              </div>
            </div>

            {/* Circular Health Score */}
            <div className="flex items-center justify-center mb-4">
              <div className="relative w-32 h-32">
                <svg className="transform -rotate-90 w-32 h-32">
                  <circle
                    cx="64"
                    cy="64"
                    r="56"
                    stroke="#e5e7eb"
                    strokeWidth="8"
                    fill="none"
                  />
                  <circle
                    cx="64"
                    cy="64"
                    r="56"
                    stroke={getStrokeColor(passion.trend)}
                    strokeWidth="8"
                    fill="none"
                    strokeDasharray={`${2 * Math.PI * 56}`}
                    strokeDashoffset={`${2 * Math.PI * 56 * (1 - passion.health / 100)}`}
                    strokeLinecap="round"
                    className="transition-all duration-1000"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <div className={`text-3xl font-bold ${getHealthColor(passion.health)}`}>
                    {passion.health}%
                  </div>
                  <div className="text-xs text-gray-600">Health</div>
                </div>
              </div>
            </div>

            {/* Behavioral Health Graph */}
            <div className="mb-4">
              <div className="text-sm font-semibold text-gray-700 mb-2">7-Day Trend</div>
              <div className="h-24 bg-gray-50 rounded-lg p-2">
                <ResponsiveContainer width="100%" height={80}>
                  <LineChart data={passion.data}>
                    <Line 
                      type="monotone" 
                      dataKey="value" 
                      stroke={getStrokeColor(passion.trend)}
                      strokeWidth={3}
                      dot={{ fill: getStrokeColor(passion.trend), r: 4 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* AI Warning/Status */}
            <div className={`p-3 rounded-lg text-sm mb-4 ${
              passion.trend === 'critical' ? 'bg-red-50 text-red-800 border border-red-200' :
              passion.trend === 'declining' ? 'bg-orange-50 text-orange-800 border border-orange-200' :
              passion.trend === 'growing' ? 'bg-green-50 text-green-800 border border-green-200' :
              'bg-blue-50 text-blue-800 border border-blue-200'
            }`}>
              {getWarningMessage(passion)}
            </div>

            {/* Action Button */}
            <button
              onClick={() => setSelectedPassion(passion)}
              className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white py-3 rounded-lg font-medium transition-all transform hover:scale-[1.02] shadow-lg"
            >
              Log Engagement
            </button>
          </div>
        ))}
      </div>

      {selectedPassion && (
        <EngagementModal
          passion={selectedPassion}
          onClose={() => setSelectedPassion(null)}
          onSubmit={(satisfactionLevel) => {
            onLogEngagement(selectedPassion.id, satisfactionLevel);
            setSelectedPassion(null);
          }}
        />
      )}
    </div>
  );
}
