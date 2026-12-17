export default function BenefitsSection() {
  const benefits = [
    {
      icon: '🎓',
      title: 'Expert Instructors',
      description: 'Learn from industry professionals with years of real-world experience.',
    },
    {
      icon: '⏰',
      title: 'Learn at Your Own Pace',
      description: 'Access courses anytime, anywhere with lifetime access to all materials.',
    },
    {
      icon: '💼',
      title: 'Career Advancement',
      description: 'Gain skills that employers value and boost your career prospects.',
    },
    {
      icon: '📱',
      title: 'Mobile Learning',
      description: 'Study on any device with our responsive platform and mobile app.',
    },
    {
      icon: '🏆',
      title: 'Certificates',
      description: 'Earn recognized certificates upon completion of courses.',
    },
    {
      icon: '💬',
      title: 'Community Support',
      description: 'Join a community of learners and get help when you need it.',
    },
  ];

  return (
    <section id="benefits" className="py-20 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Why Choose StudyHub?</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            We provide the best learning experience with features designed to help you succeed.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="text-center p-6 rounded-xl border border-gray-100 hover:border-blue-200 hover:shadow-lg transition-all"
            >
              <div className="text-5xl mb-4">{benefit.icon}</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">{benefit.title}</h3>
              <p className="text-gray-600">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
