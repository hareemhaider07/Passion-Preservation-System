export function StatsSection() {
  const stats = [
    { value: '94%', label: 'Accuracy' },
    { value: '2.4k', label: 'Users Saved' },
    { value: '2.4k', label: 'Interv Saved' },
    { value: '2.4k', label: 'Interventions' }
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12">
      {stats.map((stat, index) => (
        <div key={index}>
          <div className="text-4xl font-bold text-gray-900">{stat.value}</div>
          <div className="text-sm text-gray-600 mt-1">{stat.label}</div>
        </div>
      ))}
    </div>
  );
}
