import { Course } from '@/types/course';
import CourseCard from './CourseCard';

interface CourseGridProps {
  courses: Course[];
  favorites: Set<number>;
  onToggleFavorite: (id: number) => void;
  onViewDetails: (course: Course) => void;
}

export default function CourseGrid({ courses, favorites, onToggleFavorite, onViewDetails }: CourseGridProps) {
  if (courses.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gray-100 flex items-center justify-center">
          <span className="text-3xl font-bold text-gray-400">No</span>
        </div>
        <h3 className="text-xl font-semibold text-gray-900 mb-2">No courses found</h3>
        <p className="text-gray-600">Try adjusting your search or filter criteria</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {courses.map((course) => (
        <CourseCard
          key={course.id}
          course={course}
          isFavorite={favorites.has(course.id)}
          onToggleFavorite={onToggleFavorite}
          onViewDetails={onViewDetails}
        />
      ))}
    </div>
  );
}
