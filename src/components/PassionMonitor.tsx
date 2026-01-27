import { useState } from 'react';
import { X, Plus } from 'lucide-react';

export function PassionMonitor() {
  const [passions, setPassions] = useState([
    { id: 1, name: 'music', lastEngaged: '2 days ago' },
    { id: 2, name: 'painting', lastEngaged: '5 days ago' },
    { id: 3, name: 'reading', lastEngaged: '1 day ago' }
  ]);

  const [showAddForm, setShowAddForm] = useState(false);
  const [newPassion, setNewPassion] = useState('');

  const handleAddPassion = () => {
    if (newPassion.trim()) {
      setPassions([...passions, { 
        id: Date.now(), 
        name: newPassion, 
        lastEngaged: 'Just added' 
      }]);
      setNewPassion('');
      setShowAddForm(false);
    }
  };

  const handleRemovePassion = (id: number) => {
    setPassions(passions.filter(p => p.id !== id));
  };

  return (
    <div className="bg-gradient-to-br from-gray-700 to-gray-800 rounded-2xl p-8 text-white">
      <h3 className="text-2xl font-bold mb-2">Passion Monitor</h3>
      <p className="text-gray-300 text-sm mb-6">
        Add a Passion to begin AI tracking.
      </p>

      <div className="space-y-3">
        {passions.map((passion) => (
          <div 
            key={passion.id}
            className="bg-white/10 backdrop-blur-sm rounded-lg p-4 flex items-center justify-between hover:bg-white/15 transition-colors"
          >
            <div>
              <div className="font-medium">{passion.name}</div>
              <div className="text-xs text-gray-300 mt-1">Last: {passion.lastEngaged}</div>
            </div>
            <button 
              onClick={() => handleRemovePassion(passion.id)}
              className="w-8 h-8 rounded-full bg-red-500/20 hover:bg-red-500/30 flex items-center justify-center transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        ))}

        {showAddForm ? (
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
            <input
              type="text"
              value={newPassion}
              onChange={(e) => setNewPassion(e.target.value)}
              placeholder="Enter passion name..."
              className="w-full bg-white/20 border border-white/30 rounded-lg px-3 py-2 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-400"
              onKeyPress={(e) => e.key === 'Enter' && handleAddPassion()}
              autoFocus
            />
            <div className="flex gap-2 mt-3">
              <button
                onClick={handleAddPassion}
                className="flex-1 bg-purple-500 hover:bg-purple-600 text-white px-4 py-2 rounded-lg transition-colors text-sm font-medium"
              >
                Add
              </button>
              <button
                onClick={() => {
                  setShowAddForm(false);
                  setNewPassion('');
                }}
                className="flex-1 bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-lg transition-colors text-sm"
              >
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <button
            onClick={() => setShowAddForm(true)}
            className="w-full bg-white/10 hover:bg-white/15 backdrop-blur-sm rounded-lg p-4 flex items-center justify-center gap-2 transition-colors group"
          >
            <Plus className="w-5 h-5 text-purple-400 group-hover:text-purple-300" />
            <span className="text-purple-400 group-hover:text-purple-300">Add New Passion</span>
          </button>
        )}
      </div>

      <div className="mt-8 pt-6 border-t border-white/10">
        <button className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:opacity-90 text-white py-3 rounded-lg font-medium transition-opacity flex items-center justify-center gap-2">
          <span>▶</span>
          <span>AI Insights</span>
        </button>
      </div>
    </div>
  );
}
