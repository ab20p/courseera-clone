import React from 'react';

// --- Placeholder Colors and Data ---
const TOPIC_PLACEHOLDERS = [
  {
    title: "Arts and Humanities",
    courses: 338,
    // Storing the full class string explicitly for Tailwind JIT compatibility
    gradientClasses: "from-purple-600 to-fuchsia-500",
    text: "A&H"
  },
  {
    title: "Computer Science",
    courses: 668,
    gradientClasses: "from-blue-600 to-cyan-500",
    text: "CS"
  },
  {
    title: "Data Science",
    courses: 425,
    gradientClasses: "from-emerald-600 to-teal-500",
    text: "DS"
  },
  {
    title: "Information Technology",
    courses: 145,
    gradientClasses: "from-amber-600 to-orange-500",
    text: "IT"
  },
  {
    title: "Health",
    courses: 471,
    gradientClasses: "from-red-600 to-rose-500",
    text: "H"
  },
  {
    title: "Math and Logic",
    courses: 70,
    gradientClasses: "from-gray-700 to-slate-500",
    text: "M&L"
  },
  {
    title: "Personal Development",
    courses: 137,
    gradientClasses: "from-pink-600 to-purple-500",
    text: "PD"
  },
  {
    title: "Physical Science and Engineering",
    courses: 413,
    gradientClasses: "from-indigo-600 to-blue-500",
    text: "PSE"
  },
  {
    title: "Social Sciences",
    courses: 401,
    gradientClasses: "from-violet-600 to-pink-500",
    text: "SS"
  },
  {
    title: "Language Learning",
    courses: 150,
    gradientClasses: "from-green-600 to-lime-500",
    text: "LL"
  },
];

// Individual Topic Card Component
const TopicCard = ({ topic }) => {
    return (
      <div className="flex items-center h-[80px] w-[200px] rounded-lg shadow-sm hover:shadow-md transition duration-300 group cursor-pointer bg-white border border-gray-200 overflow-hidden">
        {/* Image/Gradient on the left */}
        <div 
          className={`flex-shrink-0 w-[80px] h-20 sm:w-[100px] sm:h-24
                     flex items-center justify-center text-white text-base font-bold
                     bg-gradient-to-r ${topic.gradientClasses}`} 
        >
          {topic.text} 
        </div>
  
        {/* Text content on the right */}
        <div className="flex-grow p-4 text-gray-900">
          <h3 className="text-sm font-bold line-clamp-2">
            {topic.title}
          </h3>
          <p className="text-xs text-gray-600 mt-1">
            {topic.courses} courses
          </p>
        </div>
      </div>
    );
  };
  
  
  // Main Component for the Topic Cards Grid Section
  const TopicCardsGrid = ({ heading = "Other topics to explore", topics = TOPIC_PLACEHOLDERS }) => {
    return (
      <div className="py-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8"> 
          
          {/* Heading */}
          <div className="mb-6">
            <h2 className="text-lg sm:text-xl font-extrabold text-gray-900">
              {heading}
            </h2>
          </div>
  
          {/* Grid Container */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {topics.map((topic, index) => (
              <TopicCard key={index} topic={topic} />
            ))}
          </div>
  
        </div>
      </div>
    );
  };

export default TopicCardsGrid;