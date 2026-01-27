export function HeroSection() {
  return (
    <section className="mt-8">
      <div className="inline-flex items-center gap-2 text-sm text-gray-700 mb-4">
        <span>⭐</span>
        <span>Predicting header-bg</span>
      </div>
      
      <h2 className="text-5xl font-bold text-gray-900 mb-4">
        Don't let your{' '}
        <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
          passions fade
        </span>
        <br />
        into routines.
      </h2>
      
      <p className="text-gray-600 text-lg max-w-2xl">
        PPS uses Behavioral AI to detect the silent lost hobbies, providing micro-interventions before it disappears.
      </p>
    </section>
  );
}
