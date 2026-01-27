export function Header() {
  return (
    <header className="bg-white/30 backdrop-blur-sm border-b border-white/20">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm text-gray-600">PPS</div>
            <h1 className="text-xl font-semibold text-gray-800">PassionFlow AI</h1>
          </div>
          
          <div className="flex items-center gap-4">
            <a 
              href="#" 
              className="text-purple-600 hover:text-purple-700 transition-colors text-sm"
            >
              Borrow Nav Links
            </a>
            <button className="bg-gradient-to-r from-purple-400 to-pink-400 text-white px-6 py-2 rounded-full hover:opacity-90 transition-opacity text-sm font-medium">
              Launch Dashboard
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
