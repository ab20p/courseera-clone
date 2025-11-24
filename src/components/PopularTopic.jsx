import React from 'react';

const MOCK_TOPICS = [
  "Stock Market",
  "Accounting",
  "Investment",
  "Financial Modeling",
  "Trading",
  "Fintech",
  "Financial Analysis",
  "Quantitative Finance",
  "Personal Finance",
];


const TopicPill = ({ topic }) => (
    <button 
        className="border border-gray-400 hover:border-blue-600 hover:text-base 
                   py-2.5 px-5 rounded-lg text-blue-600 font-medium transition duration-200 
                   whitespace-nowrap shadow-sm bg-white"
    >
        {topic}
    </button>
);


const TopicPills = ({ topics = MOCK_TOPICS }) => {
  return (
    <div className="py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
    
        <div className="mb-6">
          <h2 className="text-3xl sm:text-4xl font-regular text-gray-800">
            Popular Topics
          </h2>
        </div>

        {/* Topic Pills Container (Responsive Grid/Flex Wrap) */}
        <div className="flex flex-wrap gap-3 sm:gap-4 mx-10 px-4">
          {topics.map((topic, index) => (
            <TopicPill key={index} topic={topic} />
          ))}
        </div>

      </div>
    </div>
  );
};

export default TopicPills;