import { supabase } from './supabase';
import type { Database } from '../types/database.types';

type Passion = Database['public']['Tables']['passions']['Row'];
type EngagementLog = Database['public']['Tables']['engagement_logs']['Row'];
type PassionInsert = Database['public']['Tables']['passions']['Insert'];
type EngagementLogInsert = Database['public']['Tables']['engagement_logs']['Insert'];

export interface PassionWithData extends Passion {
  data: Array<{ day: string; value: number }>;
}

/**
 * Fetch all passions for a user
 */
export async function fetchPassions(userId: string): Promise<PassionWithData[]> {
  const { data: passions, error } = await supabase
    .from('passions')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching passions:', error);
    throw error;
  }

  // Fetch engagement logs for chart data
  const passionsWithData = await Promise.all(
    (passions || []).map(async (passion) => {
      const logs = await fetchEngagementLogs(userId, passion.id);
      const chartData = generateChartData(logs);
      return {
        ...passion,
        data: chartData,
      };
    })
  );

  return passionsWithData;
}

/**
 * Fetch engagement logs for a user (optionally filtered by passion)
 */
export async function fetchEngagementLogs(
  userId: string,
  passionId?: number
): Promise<EngagementLog[]> {
  let query = supabase
    .from('engagement_logs')
    .select('*')
    .eq('user_id', userId)
    .order('logged_at', { ascending: false });

  if (passionId !== undefined) {
    query = query.eq('passion_id', passionId);
  }

  const { data, error } = await query;

  if (error) {
    console.error('Error fetching engagement logs:', error);
    throw error;
  }

  return data || [];
}

/**
 * Add a new passion
 */
export async function addPassion(
  userId: string,
  name: string,
  category: string
): Promise<Passion> {
  const passionData: PassionInsert = {
    user_id: userId,
    name,
    category,
    health: 100,
    status: 'NEW',
    trend: 'stable',
  };

  const { data, error } = await supabase
    .from('passions')
    .insert(passionData)
    .select()
    .single();

  if (error) {
    console.error('Error adding passion:', error);
    throw error;
  }

  return data;
}

/**
 * Remove a passion
 */
export async function removePassion(passionId: number): Promise<void> {
  const { error } = await supabase
    .from('passions')
    .delete()
    .eq('id', passionId);

  if (error) {
    console.error('Error removing passion:', error);
    throw error;
  }
}

/**
 * Log an engagement activity
 */
export async function logEngagement(
  userId: string,
  passionId: number,
  satisfactionLevel: number,
  notes?: string
): Promise<void> {
  const logData: EngagementLogInsert = {
    user_id: userId,
    passion_id: passionId,
    satisfaction_level: satisfactionLevel,
    notes: notes || null,
  };

  const { error: logError } = await supabase
    .from('engagement_logs')
    .insert(logData);

  if (logError) {
    console.error('Error logging engagement:', logError);
    throw logError;
  }

  // Fetch the passion to calculate new health
  const { data: passion, error: fetchError } = await supabase
    .from('passions')
    .select('health')
    .eq('id', passionId)
    .single();

  if (fetchError) {
    console.error('Error fetching passion for update:', fetchError);
    throw fetchError;
  }

  // Calculate new health (simple: add satisfaction, max 100)
  const currentHealth = passion?.health || 0;
  const newHealth = Math.min(100, currentHealth + satisfactionLevel);

  // Determine trend and status
  const trend = newHealth > currentHealth ? 'growing' : newHealth < currentHealth ? 'declining' : 'stable';
  const status = newHealth > 90 ? 'THRIVING' : newHealth > 70 ? 'ACTIVE' : newHealth > 50 ? 'AT RISK' : 'CRITICAL';

  // Update passion
  const { error: updateError } = await supabase
    .from('passions')
    .update({
      health: newHealth,
      last_engaged_at: new Date().toISOString(),
      trend,
      status,
    })
    .eq('id', passionId);

  if (updateError) {
    console.error('Error updating passion:', updateError);
    throw updateError;
  }
}

/**
 * Generate chart data from engagement logs (last 7 days)
 */
function generateChartData(logs: EngagementLog[]): Array<{ day: string; value: number }> {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const today = new Date();
  const chartData = [];

  for (let i = 6; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    const dayName = days[date.getDay() === 0 ? 6 : date.getDay() - 1];
    
    // Find logs for this day
    const dayLogs = logs.filter(log => {
      const logDate = new Date(log.logged_at);
      return logDate.toDateString() === date.toDateString();
    });

    // Calculate average satisfaction for the day (or default to decreasing value)
    const value = dayLogs.length > 0
      ? dayLogs.reduce((sum, log) => sum + log.satisfaction_level, 0) / dayLogs.length * 10
      : Math.max(50, 100 - (6 - i) * 5);

    chartData.push({ day: dayName, value: Math.round(value) });
  }

  return chartData;
}

/**
 * Fetch user profile
 */
export async function fetchUserProfile(userId: string) {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .single();

  if (error) {
    console.error('Error fetching profile:', error);
    return null;
  }

  return data;
}
