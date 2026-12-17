interface SearchBarProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
}

export default function SearchBar({ searchTerm, onSearchChange }: SearchBarProps) {
  return (
    <div className="flex-1">
      <label htmlFor="search" className="block text-sm font-medium text-gray-700 mb-1">
        Search
      </label>
      <input
        id="search"
        type="text"
        placeholder="Search courses by title..."
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-shadow text-gray-900 placeholder-gray-500"
      />
    </div>
  );
}
