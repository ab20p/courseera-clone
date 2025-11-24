import React from 'react';

// Mock Data for the Coursera offerings table
const PROGRAM_OFFERINGS = [
    {
        program: "Guided Project",
        description: "Learn a job-relevant skill that you can use today in under 2 hours through an interactive experience guided by a subject matter expert. Access everything you need right in your browser and complete your project confidently with step-by-step instructions.",
        icon: '⚡', // Lightning bolt for speed
        color: 'text-yellow-600',
    },
    {
        program: "Project",
        description: "Learn a new tool or skill in an interactive, hands-on environment. This typically takes 2 to 4 hours and focuses on mastering a specific practical task or software.",
        icon: '🔨', // Hammer/Tool for hands-on
        color: 'text-indigo-600',
    },
    {
        program: "Course",
        description: "Take courses from the world's best instructors and universities. Courses include recorded auto-graded and peer-reviewed assignments, video lectures, and community discussion forums. When you complete a course, you'll be eligible to receive a shareable electronic Course Certificate for a small fee.",
        icon: '📚', // Books for structured learning
        color: 'text-green-600',
    },
    {
        program: "Specialization",
        description: "Enroll in a Specialization to master a specific career skill. You'll complete a series of rigorous courses, tackle hands-on projects, and earn a Specialization Certificate to share with your professional network and potential employers.",
        icon: '🏆', // Trophy for mastery
        color: 'text-red-600',
    },
];

// Component for an individual program row/card
const ProgramItem = ({ item }) => {
    return (
        <div className="border-b border-gray-100 py-4 sm:py-6 flex flex-col sm:flex-row sm:space-x-8 transition duration-200 hover:bg-gray-50 rounded-lg -mx-2 sm:-mx-4 px-2 sm:px-4">
            
            <div className="flex-shrink-0 w-full sm:w-1/4 mb-2 sm:mb-0">
                <div className="flex items-center space-x-2">
                    <span className={`text-lg ${item.color} hidden sm:inline-block`} aria-hidden="true">{item.icon}</span>
                    <p className={`font-regular text-gray-700 sm:text-base text-sm px-3 py-1 rounded-full bg-blue-50 sm:bg-transparent sm:text-gray-900 sm:p-0`}>
                        {item.program}
                    </p>
                </div>
            </div>
            
            <div className="flex-grow sm:w-3/4">
                <p className="text-xs sm:text-base text-gray-600">
                    {item.description}
                </p>
            </div>
        </div>
    );
}

// Main Component
const LearningProgramOfferings = ({ heading = "What Coursera Has To Offer" }) => {
    return (
        <div className="py-12 sm:py-16 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                
                {/* Heading */}
                <h2 className="text-3xl sm:text-4xl font-regular text-gray-800 mb-8">
                    {heading}
                </h2>

                {/* Desktop/Tablet Header Row */}
                <div className="hidden px-4 mx-10 sm:flex border-b-2 border-gray-200 pb-3 text-sm font-bold text-gray-700 sm:space-x-8">
                    <div className="w-1/4 flex-shrink-0">
                        Learning Program
                    </div>
                    <div className="w-3/4 flex-grow">
                        Description
                    </div>
                </div>

                {/* List of Program Items */}
                <div className="mt-2 px-4 mx-10 ">
                    {PROGRAM_OFFERINGS.map((item, index) => (
                        <ProgramItem key={index} item={item} />
                    ))}
                </div>

            </div>
        </div>
    );
};

export default LearningProgramOfferings;