import { CourseCategory, CourseLevel } from '@/types/course';

interface FilterControlsProps {
  selectedCategory: CourseCategory | 'All';
  selectedLevel: CourseLevel | 'All';
  onCategoryChange: (category: CourseCategory | 'All') => void;
  onLevelChange: (level: CourseLevel | 'All') => void;
}

const categories: (CourseCategory | 'All')[] = ['All', 'Development', 'Design', 'Business', 'Data Science', 'Marketing'];
const levels: (CourseLevel | 'All')[] = ['All', 'Beginner', 'Intermediate', 'Advanced'];

export default function FilterControls({
  selectedCategory,
  selectedLevel,
  onCategoryChange,
  onLevelChange,
}: FilterControlsProps) {
  return (
    <div className="flex flex-col sm:flex-row gap-4">
      <div className="flex-1">
        <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-1">
          Category
        </label>
        <select
          id="category"
          value={selectedCategory}
          onChange={(e) => onCategoryChange(e.target.value as CourseCategory | 'All')}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-shadow"
        >
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </div>

      <div className="flex-1">
        <label htmlFor="level" className="block text-sm font-medium text-gray-700 mb-1">
          Level
        </label>
        <select
          id="level"
          value={selectedLevel}
          onChange={(e) => onLevelChange(e.target.value as CourseLevel | 'All')}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-shadow"
        >
          {levels.map((level) => (
            <option key={level} value={level}>
              {level}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
