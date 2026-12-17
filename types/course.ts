export type CourseLevel = 'Beginner' | 'Intermediate' | 'Advanced';
export type CourseCategory = 'Development' | 'Design' | 'Business' | 'Data Science' | 'Marketing';

export interface Course {
  id: number;
  title: string;
  description: string;
  instructor: string;
  duration: string;
  level: CourseLevel;
  category: CourseCategory;
  price: number;
  rating: number;
  students: number;
  image: string;
  tags: string[];
}
