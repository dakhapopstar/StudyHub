'use client';

import { useState } from 'react';

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: 'How do I access my courses after purchase?',
      answer: 'Once you purchase a course, you will have immediate access to all course materials through your dashboard. You can access them anytime, anywhere, with unlimited lifetime access.',
    },
    {
      question: 'Can I get a refund if I am not satisfied?',
      answer: 'Yes, we offer a 30-day money-back guarantee on all courses. If you are not satisfied with your purchase, contact our support team within 30 days for a full refund.',
    },
    {
      question: 'Are certificates included with courses?',
      answer: 'Most of our courses include a certificate of completion that you can download and share on your LinkedIn profile or resume. Check individual course pages for specific details.',
    },
    {
      question: 'Can I download course videos for offline viewing?',
      answer: 'Yes, our mobile app allows you to download course videos for offline viewing. This feature is perfect for learning while traveling or when you do not have internet access.',
    },
    {
      question: 'How long do I have access to a course?',
      answer: 'You have lifetime access to all purchased courses. You can learn at your own pace and revisit the materials whenever you need a refresher.',
    },
  ];

  return (
    <section id="faq" className="py-20 px-4 bg-gray-50">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
          <p className="text-lg text-gray-600">
            Find answers to common questions about our platform and courses.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="bg-white rounded-xl border border-gray-200 overflow-hidden">
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-4 text-left flex items-center justify-between focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-inset"
                aria-expanded={openIndex === index}
              >
                <span className="font-semibold text-gray-900">{faq.question}</span>
                <svg
                  className={`w-5 h-5 text-gray-500 transition-transform ${openIndex === index ? 'rotate-180' : ''}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {openIndex === index && (
                <div className="px-6 pb-4 pt-0">
                  <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
