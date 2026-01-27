import { LineChart, Line, ResponsiveContainer } from 'recharts';
import { X } from 'lucide-react';

interface PassionGridProps {
  onViewInsights: () => void;
  onSelectPassion: (passion: string) => void;
}

export function PassionGrid({ onViewInsights, onSelectPassion }: PassionGridProps) {
  const passions = [
    { 
      name: 'art', 
      category: 'Creative Arts', 
      health: 100, 
      status: 'ACTIVE',
      data: [
        { value: 85 },
        { value: 88 },
        { value: 82 },
        { value: 90 },
        { value: 95 },
        { value: 92 },
        { value: 100 }
      ]
    },
    { 
      name: 'art', 
      category: 'Visual Arts', 
      health: 100, 
      status: 'ACTIVE',
      data: [
        { value: 90 },
        { value: 85 },
        { value: 88 },
        { value: 92 },
        { value: 95 },
        { value: 98 },
        { value: 100 }
      ]
    },
    { 
      name: 'musike', 
      category: 'Creative Arts', 
      health: 100, 
      status: 'ACTIVE',
      data: [
        { value: 95 },
        { value: 92 },
        { value: 88 },
        { value: 85 },
        { value: 90 },
        { value: 95 },
        { value: 100 }
      ]
    },
    { 
      name: 'Singing', 
      category: 'Music', 
      health: 100, 
      status: 'ACTIVE',
      data: [
        { value: 80 },
        { value: 85 },
        { value: 90 },
        { value: 88 },
        { value: 92 },
        { value: 96 },
        { value: 100 }
      ]
    }
  ];

  return (
    <div className="bg-white/40 backdrop-blur-sm rounded-2xl p-6 border border-white/30">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-gray-900">Passion Grid</h3>
        <button 
          onClick={onViewInsights}
          className="flex items-center gap-2 text-sm text-gray-700 hover:text-gray-900 transition-colors"
        >
          <span>▶</span>
          <span>AI Insights</span>
        </button>
      </div>

      <div className="flex items-center gap-4 mb-4">
        <button className="flex items-center gap-2 text-sm font-medium text-gray-900 bg-white/60 px-3 py-1.5 rounded-full">
          <span className="w-2 h-2 rounded-full bg-gray-900"></span>
          AI Active
        </button>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {passions.map((passion, index) => (
          <div 
            key={index}
            className="bg-white/60 rounded-xl p-4 border border-white/40 hover:border-pink-300 transition-colors cursor-pointer relative"
            onClick={() => onSelectPassion(passion.name)}
          >
            <button className="absolute top-3 right-3 w-6 h-6 rounded-full bg-red-100 flex items-center justify-center text-red-500 hover:bg-red-200 transition-colors">
              <X className="w-3 h-3" />
            </button>

            <div>
              <div className="font-semibold text-gray-900">{passion.name}</div>
              <div className="text-xs text-gray-500">{passion.category}</div>
            </div>

            <div className="mt-4 h-16">
              <ResponsiveContainer width="100%" height={64}>
                <LineChart data={passion.data}>
                  <Line 
                    type="monotone" 
                    dataKey="value" 
                    stroke="#ec4899" 
                    strokeWidth={2}
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>

            <div className="flex items-center justify-between mt-3">
              <span className="text-xs text-gray-600">Health: {passion.health}%</span>
              <span className="text-xs font-medium text-blue-600">{passion.status}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}