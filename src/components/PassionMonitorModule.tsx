import { useState } from 'react';
import { Plus, X, Activity, Loader2 } from 'lucide-react';

interface Passion {
  id: number;
  name: string;
  category: string;
  last_engaged_at: string | null;
}

interface PassionMonitorModuleProps {
  passions: Passion[];
  onAddPassion: (name: string, category: string) => Promise<void>;
  onRemovePassion: (id: number) => Promise<void>;
}

export function PassionMonitorModule({ passions, onAddPassion, onRemovePassion }: PassionMonitorModuleProps) {
  const [showAddForm, setShowAddForm] = useState(false);
  const [newPassionName, setNewPassionName] = useState('');
  const [newPassionCategory, setNewPassionCategory] = useState('');
  const [loading, setLoading] = useState(false);

  const handleAdd = async () => {
    if (newPassionName.trim() && newPassionCategory.trim()) {
      setLoading(true);
      try {
        await onAddPassion(newPassionName, newPassionCategory);
        setNewPassionName('');
        setNewPassionCategory('');
        setShowAddForm(false);
      } finally {
        setLoading(false);
      }
    }
  };

  const calculateDaysAgo = (dateString: string | null) => {
    if (!dateString) return 999;
    const date = new Date(dateString);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    return Math.floor(diff / (1000 * 60 * 60 * 24));
  };

  return (
    <div className="bg-gradient-to-br from-gray-700 to-gray-800 rounded-2xl p-6 text-white h-full flex flex-col">
      <div className="flex items-center gap-2 mb-4">
        <Activity className="w-6 h-6 text-purple-400" />
        <h3 className="text-xl font-bold">Passion Monitor</h3>
      </div>
      
      <p className="text-gray-300 text-sm mb-6">
        Track real-time engagement and emotional inputs for each passion.
      </p>

      <div className="flex-1 overflow-y-auto space-y-3 mb-4">
        {passions.map((passion) => {
          const daysAgo = calculateDaysAgo(passion.last_engaged_at);
          return (
            <div 
              key={passion.id}
              className="bg-white/10 backdrop-blur-sm rounded-xl p-4 hover:bg-white/15 transition-colors"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="font-semibold">{passion.name}</div>
                  <div className="text-xs text-gray-300 mt-1">{passion.category}</div>
                  <div className="text-xs text-gray-400 mt-2">
                    Last engaged: {daysAgo === 0 ? 'Today' : daysAgo > 365 ? 'Never' : `${daysAgo} days ago`}
                  </div>
                </div>
                <button 
                  onClick={() => onRemovePassion(passion.id)}
                  className="w-7 h-7 rounded-full bg-red-500/20 hover:bg-red-500/30 flex items-center justify-center transition-colors flex-shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
          );
        })}

        {showAddForm ? (
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
            <input
              type="text"
              value={newPassionName}
              onChange={(e) => setNewPassionName(e.target.value)}
              placeholder="Passion name (e.g., Guitar)"
              className="w-full bg-white/20 border border-white/30 rounded-lg px-3 py-2 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-400 text-sm mb-3"
              autoFocus
            />
            <input
              type="text"
              value={newPassionCategory}
              onChange={(e) => setNewPassionCategory(e.target.value)}
              placeholder="Category (e.g., Music)"
              className="w-full bg-white/20 border border-white/30 rounded-lg px-3 py-2 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-400 text-sm mb-3"
              onKeyPress={(e) => e.key === 'Enter' && handleAdd()}
            />
            <div className="flex gap-2">
              <button
                onClick={handleAdd}
                disabled={loading}
                className="flex-1 bg-purple-500 hover:bg-purple-600 text-white px-4 py-2 rounded-lg transition-colors text-sm font-medium flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Adding...
                  </>
                ) : (
                  'Add'
                )}
              </button>
              <button
                onClick={() => {
                  setShowAddForm(false);
                  setNewPassionName('');
                  setNewPassionCategory('');
                }}
                disabled={loading}
                className="flex-1 bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-lg transition-colors text-sm disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <button
            onClick={() => setShowAddForm(true)}
            className="w-full bg-white/10 hover:bg-white/15 backdrop-blur-sm rounded-xl p-4 flex items-center justify-center gap-2 transition-colors group"
          >
            <Plus className="w-5 h-5 text-purple-400 group-hover:text-purple-300" />
            <span className="text-purple-400 group-hover:text-purple-300 font-medium">Add New Passion</span>
          </button>
        )}
      </div>
    </div>
  );
}
