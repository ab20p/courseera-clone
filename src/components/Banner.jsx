import React from 'react';

const CtaBanner = ({ 
  heading = "Join for free and get personalized recommendations, updates and offers.",
  buttonText = "Join for free",
  buttonLink = "#" // Placeholder link
}) => {
  return (
    <div className="bg-blue-800 text-white py-16 sm:py-20 text-center">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Heading/Message */}
        <h2 className="text-2xl sm:text-3xl font-bold mb-8 leading-tight">
          {heading}
        </h2>

        {/* Call to Action Button */}
        <a 
          href={buttonLink} 
          className="inline-block bg-blue-600 hover:bg-blue-700 
                     text-white text-lg sm:text-xl font-semibold 
                     py-3.5 px-10 rounded-lg transition duration-300 
                     shadow-md hover:shadow-lg focus:outline-none focus:ring-4 focus:ring-blue-300"
        >
          {buttonText}
        </a>

      </div>
    </div>
  );
};

export default CtaBanner;