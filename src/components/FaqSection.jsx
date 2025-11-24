import React, { useState } from 'react';
import { ChevronRight, ChevronDown } from 'lucide-react';

// Mock Data for the FAQ
const MOCK_FAQS = [
  {
    question: "What are the best free finance courses?",
    answer: "Many top universities offer free audit tracks for their finance courses on platforms like Coursera. Look for 'Financial Markets' from Yale, 'Introduction to Corporate Finance' from Wharton, or 'Personal Finance' from the University of Michigan. These courses often allow you to view all lecture materials at no cost."
  },
  {
    question: "What are the best finance courses for beginners?",
    answer: "Beginners should start with foundational topics such as accounting principles, basic investment terminology, and personal budgeting. Specializations like 'The Complete Financial Analyst Training' or single courses focused on 'Introduction to Finance' are excellent starting points."
  },
  {
    question: "What are the best advanced finance courses?",
    answer: "For advanced learners, look for courses in complex areas like quantitative finance, algorithmic trading, financial engineering, and specialized certifications in risk management (e.g., FRM preparation) or ethical hacking for finance (FinTech security)."
  },
  {
    question: "Is a Finance degree worth it in 2024?",
    answer: "A Finance degree remains highly valuable, especially when paired with modern skills like data analysis and coding (Python/R). It provides a strong foundation for careers in banking, investment, corporate strategy, and technology-driven financial roles (FinTech)."
  },
  {
    question: "How long does it take to learn financial modeling?",
    answer: "Basic financial modeling concepts can be learned in 4-8 weeks through an intensive specialization. Achieving proficiency and speed in building complex models (like LBO or DCF models) typically takes several months of dedicated practice and real-world application."
  },
];

// Individual FAQ Accordion Item
const FAQItem = ({ faq }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-gray-200">
      <button
        className="w-full flex items-center justify-between py-8 text-left group transition duration-150"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
      >
        <div className="flex items-center space-x-3">
          <ChevronRight 
            size={20} 
            className={`text-gray-500 transition-transform duration-300 ${isOpen ? 'rotate-90 text-blue-600' : 'rotate-0'}`}
          />
          <span className={`text-base font-medium text-gray-800 group-hover:text-blue-600 ${isOpen ? 'text-blue-600' : ''}`}>
            {faq.question}
          </span>
        </div>
      </button>
      
      {/* Answer Content - Conditionally rendered */}
      <div 
        className={`overflow-hidden transition-all duration-500 ease-in-out ${isOpen ? 'max-h-96 opacity-100 py-3' : 'max-h-0 opacity-0'}`}
      >
        <p className="pl-8 text-gray-600 text-sm sm:text-base">
          {faq.answer}
        </p>
      </div>
    </div>
  );
};


// Main FAQ Section Component
const FAQSection = ({ heading = "Frequently Asked Questions about Finance", maxItems = 3 }) => {
  const [showAll, setShowAll] = useState(false);
  
  // Determine which items to display
  const itemsToShow = showAll ? MOCK_FAQS : MOCK_FAQS.slice(0, maxItems);
  const remainingCount = MOCK_FAQS.length - maxItems;

  return (
    <div className="py-10 bg-white mx-10">
      <div className="max-w-4xl mx-auto px-8 sm:px-6 lg:px-8">
        
        {/* Heading */}
        <div className="mb-6">
          <h2 className="text-lg sm:text-xl font-extrabold text-gray-900">
            {heading}
          </h2>
        </div>

        {/* FAQ List Container */}
        <div className="border-t border-gray-200">
          {itemsToShow.map((faq, index) => (
            <FAQItem key={index} faq={faq} />
          ))}
        </div>

        {/* Show More Button */}
        {remainingCount > 0 && !showAll && (
            <div className="flex justify-center mt-8">
                <button 
                    onClick={() => setShowAll(true)}
                    className="flex items-center space-x-2 text-blue-600 hover:text-blue-700 font-medium text-base transition duration-150"
                >
                    <span>Show all {remainingCount} frequently asked questions</span>
                    <ChevronDown size={18} />
                </button>
            </div>
        )}
        
        {/* Footer Disclaimer */}
        <div className="mt-16 text-lg text-gray-500 max-w-4xl mx-auto text-left">
   This FAQ content has been made available for informational purposes only. Learners are advised to conduct additional research to ensure that courses and other credentials pursued meet their personal, professional, and financial goals.
        </div>
      </div>
    </div>
  );
};

export default FAQSection;