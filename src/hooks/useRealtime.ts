import { useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { RealtimeChannel } from '@supabase/supabase-js';

/**
 * Hook to subscribe to real-time changes on the passions table
 * This keeps multiple tabs in sync
 */
export function useRealtime(userId: string | undefined, onUpdate: () => void) {
  useEffect(() => {
    if (!userId) return;

    let channel: RealtimeChannel;

    const setupRealtimeSubscription = async () => {
      // Subscribe to changes on the passions table for this user
      channel = supabase
        .channel(`passions:user_id=eq.${userId}`)
        .on(
          'postgres_changes',
          {
            event: '*', // Listen to all events: INSERT, UPDATE, DELETE
            schema: 'public',
            table: 'passions',
            filter: `user_id=eq.${userId}`,
          },
          (payload) => {
            console.log('Realtime update received:', payload);
            onUpdate();
          }
        )
        .subscribe();
    };

    setupRealtimeSubscription();

    // Cleanup subscription on unmount
    return () => {
      if (channel) {
        supabase.removeChannel(channel);
      }
    };
  }, [userId, onUpdate]);
}
