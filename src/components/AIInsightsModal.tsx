import { X } from 'lucide-react';

interface AIInsightsModalProps {
  onClose: () => void;
  selectedPassion: string | null;
}

export function AIInsightsModal({ onClose, selectedPassion }: AIInsightsModalProps) {
  const insights = [
    {
      name: 'Arts',
      risk: 'Low Risk',
      riskColor: 'text-green-600 bg-green-100',
      health: '100%',
      trend: 'Stable',
      daysToCritical: 16
    },
    {
      name: 'Exercise',
      risk: 'Low Risk',
      riskColor: 'text-green-600 bg-green-100',
      health: '100%',
      trend: 'Stable',
      daysToCritical: 18
    },
    {
      name: 'Music',
      risk: 'Low Risk',
      riskColor: 'text-green-600 bg-green-100',
      health: '100%',
      trend: 'Stable',
      daysToCritical: 16
    }
  ];

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-lg w-full p-8 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        <h2 className="text-2xl font-bold text-gray-900 mb-6">
          AI Insights & Predictions
        </h2>

        <div className="space-y-4">
          {insights.map((insight, index) => (
            <div
              key={index}
              className="border border-gray-200 rounded-xl p-4 hover:border-purple-300 transition-colors relative"
            >
              <button className="absolute top-3 right-3 w-6 h-6 rounded-full bg-red-100 flex items-center justify-center text-red-500 hover:bg-red-200 transition-colors">
                <X className="w-3 h-3" />
              </button>

              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <h3 className="font-bold text-gray-900">{insight.name}</h3>
                  <span className={`text-xs font-medium px-2 py-1 rounded-full ${insight.riskColor}`}>
                    {insight.risk}
                  </span>
                </div>

                <div className="text-sm text-gray-600">
                  <div>Health: <span className="font-medium text-gray-900">{insight.health}</span> | Trend: <span className="font-medium text-gray-900">{insight.trend}</span></div>
                  <div className="mt-1">Days to critical: <span className="font-medium text-gray-900">{insight.daysToCritical}</span></div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <button
          onClick={onClose}
          className="mt-6 w-full bg-gray-200 hover:bg-gray-300 text-gray-800 py-3 rounded-lg font-medium transition-colors"
        >
          Close
        </button>
      </div>
    </div>
  );
}
