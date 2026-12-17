'use client';

import { useState, useMemo } from 'react';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import SearchBar from '@/components/SearchBar';
import FilterControls from '@/components/FilterControls';
import CourseGrid from '@/components/CourseGrid';
import CourseDetailsPanel from '@/components/CourseDetailsPanel';
import FavoritesSection from '@/components/FavoritesSection';
import BenefitsSection from '@/components/BenefitsSection';
import FAQSection from '@/components/FAQSection';
import Footer from '@/components/Footer';
import { courses } from '@/data/courses';
import { Course, CourseCategory, CourseLevel } from '@/types/course';

export default function Home() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<CourseCategory | 'All'>('All');
  const [selectedLevel, setSelectedLevel] = useState<CourseLevel | 'All'>('All');
  const [favorites, setFavorites] = useState<Set<number>>(new Set());
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);

  const filteredCourses = useMemo(() => {
    return courses.filter((course) => {
      const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || course.category === selectedCategory;
      const matchesLevel = selectedLevel === 'All' || course.level === selectedLevel;
      return matchesSearch && matchesCategory && matchesLevel;
    });
  }, [searchTerm, selectedCategory, selectedLevel]);

  const handleToggleFavorite = (id: number) => {
    setFavorites((prev) => {
      const newFavorites = new Set(prev);
      if (newFavorites.has(id)) {
        newFavorites.delete(id);
      } else {
        newFavorites.add(id);
      }
      return newFavorites;
    });
  };

  const handleRemoveAllFavorites = () => {
    setFavorites(new Set());
  };

  const handleViewDetails = (course: Course) => {
    setSelectedCourse(course);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <Hero />

      <main className="flex-1">
        <section id="courses" className="py-16 px-4 bg-white">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Explore Courses</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Find the perfect course to enhance your skills and advance your career.
              </p>
            </div>

            <div className="flex flex-col lg:flex-row gap-6 mb-8">
              <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />
              <FilterControls
                selectedCategory={selectedCategory}
                selectedLevel={selectedLevel}
                onCategoryChange={setSelectedCategory}
                onLevelChange={setSelectedLevel}
              />
            </div>

            <CourseGrid
              courses={filteredCourses}
              favorites={favorites}
              onToggleFavorite={handleToggleFavorite}
              onViewDetails={handleViewDetails}
            />
          </div>
        </section>

        <FavoritesSection
          favorites={favorites}
          courses={courses}
          onRemoveFavorite={handleToggleFavorite}
          onToggleFavorite={handleToggleFavorite}
          onViewDetails={handleViewDetails}
        />

        <BenefitsSection />
        <FAQSection />
      </main>

      <Footer />

      {selectedCourse && (
        <CourseDetailsPanel
          course={selectedCourse}
          onClose={() => setSelectedCourse(null)}
        />
      )}
    </div>
  );
}
