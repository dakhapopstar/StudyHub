export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" aria-label="Main navigation">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">S</span>
            </div>
            <span className="text-xl font-bold text-gray-900">StudyHub</span>
          </div>

          <ul className="hidden md:flex items-center gap-8">
            <li>
              <a href="#courses" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">
                Courses
              </a>
            </li>
            <li>
              <a href="#benefits" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">
                Benefits
              </a>
            </li>
            <li>
              <a href="#faq" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">
                FAQ
              </a>
            </li>
          </ul>

          <button className="bg-blue-600 text-white px-5 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">
            Sign In
          </button>
        </div>
      </nav>
    </header>
  );
}
