import { useState } from 'react';
import { X, Heart, Smile, Meh, Frown } from 'lucide-react';

interface Passion {
  id: number;
  name: string;
}

interface EngagementModalProps {
  passion: Passion;
  onClose: () => void;
  onSubmit: (satisfactionLevel: number, durationMinutes: number) => void;
}

export function EngagementModal({ passion, onClose, onSubmit }: EngagementModalProps) {
  const [satisfaction, setSatisfaction] = useState<number | null>(null);
  const [duration, setDuration] = useState(30);

  const handleSubmit = () => {
    if (satisfaction !== null) {
      // Calculate satisfaction impact: high satisfaction = more health boost
      const impact = Math.round((satisfaction / 100) * 20); // 0-20 points
      onSubmit(impact, duration);
    }
  };

  const emotionalLevels = [
    { icon: Frown, label: 'Frustrated', value: 25, color: 'text-red-500' },
    { icon: Meh, label: 'Neutral', value: 50, color: 'text-yellow-500' },
    { icon: Smile, label: 'Good', value: 75, color: 'text-blue-500' },
    { icon: Heart, label: 'Inspired', value: 100, color: 'text-green-500' }
  ];

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-md w-full p-8 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Log Engagement
        </h2>
        <p className="text-gray-600 mb-6">How was your {passion.name} session?</p>

        {/* Duration Input */}
        <div className="mb-6">
          <label className="block text-sm font-semibold text-gray-700 mb-3">
            Duration (minutes)
          </label>
          <input
            type="range"
            min="5"
            max="180"
            step="5"
            value={duration}
            onChange={(e) => setDuration(Number(e.target.value))}
            className="w-full h-2 bg-purple-200 rounded-lg appearance-none cursor-pointer accent-purple-600"
          />
          <div className="text-center mt-2">
            <span className="text-2xl font-bold text-purple-600">{duration}</span>
            <span className="text-gray-600 ml-1">min</span>
          </div>
        </div>

        {/* Emotional Input */}
        <div className="mb-6">
          <label className="block text-sm font-semibold text-gray-700 mb-3">
            How did it feel?
          </label>
          <div className="grid grid-cols-4 gap-3">
            {emotionalLevels.map((level) => {
              const Icon = level.icon;
              return (
                <button
                  key={level.value}
                  onClick={() => setSatisfaction(level.value)}
                  className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all ${
                    satisfaction === level.value
                      ? 'border-purple-500 bg-purple-50 scale-105'
                      : 'border-gray-200 hover:border-gray-300 bg-white'
                  }`}
                >
                  <Icon className={`w-8 h-8 ${satisfaction === level.value ? 'text-purple-600' : level.color}`} />
                  <span className="text-xs font-medium text-gray-700">{level.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Notes */}
        <div className="mb-6">
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Notes (optional)
          </label>
          <textarea
            placeholder="What did you work on? Any thoughts?"
            className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400 resize-none"
            rows={3}
          />
        </div>

        {/* Submit Button */}
        <button
          onClick={handleSubmit}
          disabled={satisfaction === null}
          className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 disabled:from-gray-300 disabled:to-gray-400 disabled:cursor-not-allowed text-white py-4 rounded-lg font-semibold transition-all transform hover:scale-[1.02] disabled:transform-none"
        >
          {satisfaction === null ? 'Select an emotion to continue' : 'Save Engagement'}
        </button>

        {satisfaction !== null && (
          <p className="text-center text-sm text-gray-600 mt-3">
            This will boost your passion health by ~{Math.round((satisfaction / 100) * 20)} points
          </p>
        )}
      </div>
    </div>
  );
}
