import { useState, useEffect, useCallback } from 'react';
import { DashboardHeader } from './DashboardHeader';
import { IdentityDriftAnalysis } from './IdentityDriftAnalysis';
import { AIMicroSchedule } from './AIMicroSchedule';
import { PassionMonitorModule } from './PassionMonitorModule';
import { DynamicPassionGrid } from './DynamicPassionGrid';
import { useAuth } from '../contexts/AuthContext';
import { fetchPassions, addPassion, removePassion, logEngagement, type PassionWithData } from '../lib/database';
import { useRealtime } from '../hooks/useRealtime';
import { toast } from 'sonner';

export function Dashboard() {
  const { user } = useAuth();
  const [passions, setPassions] = useState<PassionWithData[]>([]);
  const [loading, setLoading] = useState(true);

  // Fetch passions on mount
  useEffect(() => {
    if (user) {
      loadPassions();
    }
  }, [user]);

  const loadPassions = useCallback(async () => {
    if (!user) return;
    
    try {
      setLoading(true);
      const data = await fetchPassions(user.id);
      setPassions(data);
    } catch (error) {
      console.error('Error loading passions:', error);
      toast.error('Failed to load passions');
    } finally {
      setLoading(false);
    }
  }, [user]);

  // Setup realtime subscription
  useRealtime(user?.id, loadPassions);

  const handleAddPassion = async (name: string, category: string) => {
    if (!user) return;

    try {
      await addPassion(user.id, name, category);
      toast.success(`Added passion: ${name}`);
      await loadPassions(); // Reload passions
    } catch (error) {
      console.error('Error adding passion:', error);
      toast.error('Failed to add passion');
    }
  };

  const handleRemovePassion = async (id: number) => {
    try {
      await removePassion(id);
      toast.success('Passion removed');
      await loadPassions(); // Reload passions
    } catch (error) {
      console.error('Error removing passion:', error);
      toast.error('Failed to remove passion');
    }
  };

  const handleLogEngagement = async (id: number, satisfactionLevel: number) => {
    if (!user) return;

    try {
      await logEngagement(user.id, id, satisfactionLevel);
      toast.success('Engagement logged!');
      await loadPassions(); // Reload passions to show updated health
    } catch (error) {
      console.error('Error logging engagement:', error);
      toast.error('Failed to log engagement');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen">
        <DashboardHeader />
        <div className="container mx-auto px-6 py-8 flex items-center justify-center">
          <div className="text-center">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
            <p className="mt-4 text-gray-600">Loading your passions...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <DashboardHeader />
      
      <main className="container mx-auto px-6 py-8">
        {/* Hero Section */}
        <div className="mb-8">
          <h2 className="text-4xl font-bold text-gray-900 mb-3">
            Welcome back, <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">{user?.email?.split('@')[0] || 'User'}</span>
          </h2>
          <p className="text-gray-600 text-lg">
            Your identity preservation dashboard is tracking {passions.length} passions
          </p>
        </div>

        {/* Three Core Modules */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <div className="lg:col-span-2">
            <IdentityDriftAnalysis />
          </div>
          <div>
            <PassionMonitorModule 
              passions={passions}
              onAddPassion={handleAddPassion}
              onRemovePassion={handleRemovePassion}
            />
          </div>
        </div>

        {/* AI Micro-Schedule */}
        <div className="mb-8">
          <AIMicroSchedule />
        </div>

        {/* Dynamic Passion Grid */}
        <DynamicPassionGrid 
          passions={passions}
          onLogEngagement={handleLogEngagement}
          onRemovePassion={handleRemovePassion}
        />
      </main>
    </div>
  );
}
