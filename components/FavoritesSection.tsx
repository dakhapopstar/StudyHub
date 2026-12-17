import { Course } from '@/types/course';

interface FavoritesSectionProps {
  favorites: Set<number>;
  courses: Course[];
  onRemoveFavorite: (id: number) => void;
  onToggleFavorite: (id: number) => void;
  onViewDetails: (course: Course) => void;
}

export default function FavoritesSection({
  favorites,
  courses,
  onRemoveFavorite,
  onToggleFavorite,
  onViewDetails,
}: FavoritesSectionProps) {
  const favoriteCourses = courses.filter((course) => favorites.has(course.id));

  return (
    <section id="favorites" className="py-16 px-4 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Your Favorites</h2>
            <p className="text-gray-600">
              {favorites.size} {favorites.size === 1 ? 'course' : 'courses'} saved
            </p>
          </div>
          {favorites.size > 0 && (
            <button
              onClick={() => favorites.forEach((id) => onRemoveFavorite(id))}
              className="text-red-600 hover:text-red-700 font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
            >
              Clear All
            </button>
          )}
        </div>

        {favoriteCourses.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-xl border border-gray-200">
            <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gray-100 flex items-center justify-center">
              <span className="text-3xl font-bold text-gray-400">Empty</span>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No favorites yet</h3>
            <p className="text-gray-600">Start adding courses to your favorites to see them here</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {favoriteCourses.map((course) => (
              <div
                key={course.id}
                className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-lg font-semibold text-gray-900 line-clamp-2">{course.title}</h3>
                  <button
                    onClick={() => onToggleFavorite(course.id)}
                    className="p-2 rounded-full hover:bg-gray-100 transition-colors focus:outline-none focus:ring-2 focus:ring-red-500"
                    aria-label="Remove from favorites"
                  >
                    <svg className="w-5 h-5 text-red-500 fill-current" viewBox="0 0 24 24">
                      <path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                  </button>
                </div>
                <p className="text-sm text-gray-600 mb-4 line-clamp-2">{course.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xl font-bold text-gray-900">{course.price.toLocaleString('en-US')} ₸</span>
                  <button
                    onClick={() => onViewDetails(course)}
                    className="text-blue-600 hover:text-blue-700 font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                  >
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
