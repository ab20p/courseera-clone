import React, { useState } from 'react';
import { ChevronRight } from 'lucide-react';


const MOCK_DEGREES = [
  {
    partner: 'S.P. Jain Institute of Management & Research (SPJIMR)',
    logo: 'https://placehold.co/40x40/512984/white?text=S',
    image: '/img1.png',
    title: 'PG Diploma in Management (PGDM)...',
    type: 'Degree',
  },
  {
    partner: 'O.P. Jindal Global University',
    logo: 'https://placehold.co/40x40/003C6C/white?text=O',
    image: '/img2.png',
    title: 'MBA in Business Analytics',
    type: 'Degree',
  },
  {
    partner: 'IIT Roorkee',
    logo: 'https://placehold.co/40x40/a72828/white?text=I',
    image: '/img1.png',
    title: 'Executive MBA',
    type: 'Degree',
  },
  
  {
    partner: 'University of Michigan',
    logo: 'https://placehold.co/40x40/003366/white?text=U',
    image: '/img3.png',
    title: 'Master of Public Health (Online)',
    type: 'Degree',
  },
  {
    partner: 'London Business School',
    logo: 'https://placehold.co/40x40/1A1A1A/white?text=L',
    image: '/img1.png',
    title: 'Executive Master of Management',
    type: 'Degree',
  },
  {
    partner: 'HEC Paris',
    logo: 'https://placehold.co/40x40/800000/white?text=H',
    image: '/img1.png',
    title: 'MSc in Innovation and Entrepreneurship',
    type: 'Degree',
  },
];


const DegreeCard = ({ degree }) => (
  <div className="bg-white h-[400px] border border-gray-200 rounded-lg shadow-sm hover:shadow-lg transition duration-300 w-[90%] flex-shrink-0 cursor-pointer">
   
    <img 
      src={degree.image} 
      alt={degree.title} 
      className="w-full h-56 object-cover rounded-t-lg" 
      onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/300x180/374151/white?text=Degree+Image"; }}
    />

    <div className="p-4 space-y-3">

      <div className="flex items-center space-x-2">
        <img 
          src={degree.logo} 
          alt={degree.partner} 
          className="w-5 h-5 rounded-full"
          onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/20x20/F0F0F0/000?text=L"; }}
        />
        <span className="text-xs text-gray-500 font-medium truncate">{degree.partner}</span>
      </div>

    
      <h3 className="text-base font-bold text-gray-900 line-clamp-2">
        {degree.title}
      </h3>

      <div className="pt-2 border-t border-gray-100 space-y-1">
        <p className="flex items-center text-sm text-gray-700">
         
          <svg className="w-4 h-4 mr-2 text-blue-600" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path></svg>
          Earn a degree
        </p>
        <p className="text-sm text-gray-500 ml-6">
          {degree.type}
        </p>
      </div>
    </div>
  </div>
);

const DegreeCarousel = ({ heading }) => {
  const [currentPage, setCurrentPage] = useState(0);

  const carouselRef = React.useRef(null); 
  
  const scrollToNext = () => {
    if (carouselRef.current) {
      
      const scrollAmount = carouselRef.current.offsetWidth / 3; 
      carouselRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };


  return (
    <div className="py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Heading */}
        <div className="mb-6">
          <h2 className="text-3xl sm:text-4xl font-regular text-gray-800">
           Earn Your Degree
          </h2>
        </div>

        <div className="relative px-4 mx-10">
            <div 
                ref={carouselRef}
               
                className="flex flex-nowrap overflow-x-hidden snap-x snap-mandatory pb-6 space-x-6 hide-scrollbar"
                style={{ scrollBehavior: 'smooth' }}
            >
                {MOCK_DEGREES.map((degree, index) => (
                    <div 
                        key={index} 
                        
                        className="w-[80%] sm:w-[40%] lg:w-[31.3333%] flex-shrink-0 snap-start" 
                    >
                        <DegreeCard degree={degree} />
                    </div>
                ))}
            </div>


            <button 
                onClick={scrollToNext}
             
                className="hidden lg:flex absolute top-1/2 right-0 transform -translate-y-1/2 translate-x-1/2 z-10 p-4 border border-gray-300 bg-white text-gray-600 hover:text-blue-600 hover:border-blue-600 rounded-full transition duration-150 shadow-md"
                aria-label="Next degrees"
            >
                <ChevronRight size={24} />
            </button>
        </div>


       
        <div className="flex justify-center mt-6 space-x-2">
         
          {MOCK_DEGREES.map((_, index) => (
            <button
              key={index}
              
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                index < 5
                    ? index === currentPage 
                        ? 'bg-blue-600 w-4' 
                        : 'bg-gray-300'
                    : 'hidden'
              }`}
              aria-label={`Go to item ${index + 1}`}
            />
          ))}
        </div>

      </div>
    </div>
  );
};

export default DegreeCarousel;