import { useState, useEffect } from 'react';
import { Calendar, Clock, Sparkles, Loader2 } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../lib/supabase';
import { generateScheduleLocal } from '../lib/ai-local';
import { toast } from 'sonner';

interface ScheduleBlock {
  time: string;
  passion: string;
  activity: string;
  duration: string;
}

export function AIMicroSchedule() {
  const { user } = useAuth();
  const [schedule, setSchedule] = useState<ScheduleBlock[]>([]);
  const [loading, setLoading] = useState(false);
  const [generating, setGenerating] = useState(false);

  // Load the latest schedule from database
  useEffect(() => {
    if (user) {
      loadLatestSchedule();
    }
  }, [user]);

  const loadLatestSchedule = async () => {
    if (!user) return;

    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('micro_schedules')
        .select('*')
        .eq('user_id', user.id)
        .eq('is_active', true)
        .order('generated_at', { ascending: false })
        .limit(1)
        .single();

      if (error && error.code !== 'PGRST116') {
        // PGRST116 is "no rows returned", which is fine
        throw error;
      }

      if (data) {
        setSchedule(data.schedule_json as ScheduleBlock[]);
      }
    } catch (error) {
      console.error('Error loading schedule:', error);
    } finally {
      setLoading(false);
    }
  };

  const generateSchedule = async () => {
    if (!user) return;

    try {
      setGenerating(true);

      // Fetch user's passions
      const { data: passions, error: passionsError } = await supabase
        .from('passions')
        .select('name, category')
        .eq('user_id', user.id);

      if (passionsError) throw passionsError;

      if (!passions || passions.length === 0) {
        toast.error('Please add some passions first!');
        return;
      }

      let newSchedule: ScheduleBlock[];

      // Check if we're in production (Vercel) or development
      const isProduction = import.meta.env.PROD;
      
      if (isProduction) {
        // Use serverless function in production
        const response = await fetch('/api/generate-schedule', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ passions }),
        });

        if (!response.ok) {
          throw new Error('Failed to generate schedule');
        }

        const { schedule } = await response.json();
        newSchedule = schedule;
      } else {
        // Use local OpenAI client in development
        newSchedule = await generateScheduleLocal(passions);
      }

      // Save to database
      const { error: saveError } = await supabase
        .from('micro_schedules')
        .insert({
          user_id: user.id,
          schedule_json: newSchedule,
          is_active: true,
        });

      if (saveError) throw saveError;

      setSchedule(newSchedule);
      toast.success('Schedule generated successfully!');
    } catch (error: any) {
      console.error('Error generating schedule:', error);
      if (error.message?.includes('API key')) {
        toast.error('OpenAI API key not configured. Check your .env file.');
      } else {
        toast.error('Failed to generate schedule: ' + error.message);
      }
    } finally {
      setGenerating(false);
    }
  };

  if (loading) {
    return (
      <div className="bg-white/40 backdrop-blur-sm rounded-2xl p-6 border border-white/30">
        <div className="flex items-center justify-center py-12">
          <Loader2 className="w-8 h-8 animate-spin text-purple-600" />
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white/40 backdrop-blur-sm rounded-2xl p-6 border border-white/30">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-gray-900">AI Micro-Schedule</h3>
            <p className="text-sm text-gray-600">Personalized passion spark blocks in your daily routine</p>
          </div>
        </div>
        <button
          onClick={generateSchedule}
          disabled={generating}
          className="px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 hover:opacity-90 text-white rounded-lg text-sm font-medium transition-opacity disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
        >
          {generating ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Generating...
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4" />
              {schedule.length > 0 ? 'Regenerate' : 'Generate Schedule'}
            </>
          )}
        </button>
      </div>

      {schedule.length === 0 ? (
        <div className="text-center py-12">
          <Sparkles className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600 mb-4">No schedule generated yet</p>
          <p className="text-sm text-gray-500">Click "Generate Schedule" to create your personalized micro-schedule</p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
            {schedule.map((item, index) => (
              <div
                key={index}
                className="rounded-xl p-4 border transition-all bg-gradient-to-br from-purple-100 to-pink-100 border-purple-300 shadow-md"
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-purple-600" />
                    <span className="text-sm font-semibold text-purple-900">
                      {item.time}
                    </span>
                  </div>
                  <Sparkles className="w-4 h-4 text-purple-600" />
                </div>
                <div className="font-medium text-purple-900 mb-1">
                  {item.passion}
                </div>
                <div className="text-sm text-purple-800 mb-2">
                  {item.activity}
                </div>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-xs text-purple-700">
                    {item.duration}
                  </span>
                  <span className="text-xs font-medium text-purple-600 bg-purple-200/50 px-2 py-0.5 rounded-full">
                    Passion Spark
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-xl">
            <p className="text-blue-900 text-sm">
              <strong>AI Insight:</strong> I've identified {schedule.length} optimal gaps in your schedule for passion activities. These micro-sessions are designed to prevent creative drift while respecting your daily commitments.
            </p>
          </div>
        </>
      )}
    </div>
  );
}
