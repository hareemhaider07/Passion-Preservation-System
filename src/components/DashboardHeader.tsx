import { LogOut, Settings, Bell, Sparkles } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { toast } from 'sonner';

export function DashboardHeader() {
  const { signOut, user } = useAuth();

  const handleNotifications = () => {
    toast.info('No new notifications', {
      description: 'You\'re all caught up! 🎉'
    });
  };

  const handleSettings = () => {
    toast.info('Settings', {
      description: 'Settings panel coming soon!'
    });
  };

  return (
    <header className="bg-white/30 backdrop-blur-xl border-b border-white/20 sticky top-0 z-40">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">PassionFlow AI</h1>
              <p className="text-xs text-gray-600">Identity Preservation System</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <button 
              onClick={handleNotifications}
              className="w-10 h-10 rounded-full bg-white/40 hover:bg-white/60 flex items-center justify-center transition-colors relative"
              title="Notifications"
            >
              <Bell className="w-5 h-5 text-gray-700" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            <button 
              onClick={handleSettings}
              className="w-10 h-10 rounded-full bg-white/40 hover:bg-white/60 flex items-center justify-center transition-colors"
              title="Settings"
            >
              <Settings className="w-5 h-5 text-gray-700" />
            </button>
            <button 
              onClick={() => signOut()}
              className="flex items-center gap-2 px-4 py-2 bg-white/40 hover:bg-white/60 rounded-full transition-colors"
              title="Logout"
            >
              <LogOut className="w-4 h-4 text-gray-700" />
              <span className="text-sm font-medium text-gray-700">Logout</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
