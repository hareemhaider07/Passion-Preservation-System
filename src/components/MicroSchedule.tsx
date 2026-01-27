import { Calendar, Clock } from 'lucide-react';

export function MicroSchedule() {
  const schedules = [
    {
      passion: 'Reading',
      category: 'ROUTINE',
      day: 'Monday',
      time: '11:15 - 13:00',
      status: 'Scheduled',
      statusColor: 'bg-purple-100 text-purple-700'
    },
    {
      passion: 'Exercise',
      category: 'FITNESS',
      day: 'Thursday',
      time: '14:00 - 15:00',
      status: 'Scheduled',
      statusColor: 'bg-purple-100 text-purple-700'
    },
    {
      passion: 'Music Practice',
      category: 'CREATIVE',
      day: 'Wednesday',
      time: '18:00 - 19:30',
      status: 'TH 04M',
      statusColor: 'bg-blue-100 text-blue-700'
    }
  ];

  return (
    <div className="bg-white/40 backdrop-blur-sm rounded-2xl p-6 border border-white/30">
      <div className="flex items-center gap-2 mb-6">
        <Calendar className="w-5 h-5 text-gray-700" />
        <h3 className="text-xl font-bold text-gray-900">Personalized AI Micro-Schedule</h3>
      </div>

      <p className="text-sm text-gray-600 mb-6">
        Title scheduls cand AS shouuehahs and ispirr-ous disanyself 121ruy b0E.
      </p>

      <div className="space-y-3">
        {schedules.map((schedule, index) => (
          <div
            key={index}
            className="bg-gradient-to-r from-blue-400/20 to-purple-400/20 rounded-xl p-4 border border-white/40"
          >
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-medium text-gray-600 bg-white/60 px-2 py-0.5 rounded">
                    {schedule.category}
                  </span>
                </div>
                <h4 className="font-semibold text-gray-900">{schedule.passion}</h4>
                <div className="flex items-center gap-3 mt-2 text-sm text-gray-600">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {schedule.day}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {schedule.time}
                  </span>
                </div>
              </div>
              <span className={`text-xs font-medium px-3 py-1 rounded-full ${schedule.statusColor}`}>
                {schedule.status}
              </span>
            </div>
          </div>
        ))}
      </div>

      <button className="w-full mt-4 bg-gradient-to-r from-purple-500 to-pink-500 hover:opacity-90 text-white py-3 rounded-lg font-medium transition-opacity">
        Generate New Schedule
      </button>
    </div>
  );
}
