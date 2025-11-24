import React from 'react';
import { Search, ChevronDown } from 'lucide-react';

export const HeaderUtilityBar = () => (
  <div className="bg-gray-900 text-white text-xs font-semibold tracking-wide">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-10 flex items-center space-x-6">
      <NavItem text="For Individuals" isActive />
      <NavItem text="For Businesses" />
      <NavItem text="For Universities" />
      <NavItem text="For Governments" />
    </div>
  </div>
);
 export const NavItem = ({ text, isActive }) => (
  <a 
    href="#" 
    className={`py-2 px-1 rounded-sm transition duration-150 ${
      isActive 
        ? 'text-white border-b-2 border-white' 
        : 'text-gray-400 hover:text-white'
    }`}
  >
    {text}
  </a>
);

export const MainNavBar = () => (
  <nav className="bg-white border-b border-gray-200 shadow-sm">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
      
      {/* Logo and Explore Dropdown */}
      <div className="flex items-center space-x-6">
        <span className="text-4xl font-extrabold text-blue-700 font-serif cursor-pointer">coursera</span>
        
        <button className="hidden lg:flex items-center space-x-1 text-gray-700 hover:text-blue-700 transition duration-150 py-2 px-3 rounded-lg text-sm font-medium">
          <span>Explore</span>
          <ChevronDown size={18} className="text-gray-500" />
        </button>
      </div>

      {/* Search Bar (Center) */}
      <div className="flex-grow max-w-xl mx-8 hidden sm:block">
        <div className="relative w-full">
          <input
            type="text"
            placeholder="What do you want to learn?"
            className="w-full py-3 pl-5 pr-12 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 text-base shadow-sm"
          />
          <button className="absolute right-0 top-0 h-full w-12 bg-blue-600 hover:bg-blue-700 text-white rounded-r-lg flex items-center justify-center transition duration-150">
            <Search size={22} />
          </button>
        </div>
      </div>

      {/* Auth Buttons */}
      <div className="flex items-center space-x-4">
        <button className="text-blue-600 hover:text-blue-700 py-2 px-3 text-base font-semibold rounded-lg transition duration-150 hidden md:inline-block">
          Log In
        </button>
        <button className="border-2 border-blue-600 text-blue-600 hover:bg-blue-50 py-2.5 px-6 text-base font-semibold rounded-lg transition duration-150">
          Join for Free
        </button>
      </div>
    </div>
  </nav>
);

export const HeroBanner = () => {
    const categories = [
        "Leadership And Management", 
        "Marketing", 
        "Entrepreneurship", 
        "Business Essentials", 
        "Business Strategy"
    ];

    return (
        <div className="bg-gradient-to-r from-blue-900 to-blue-500 text-white py-12 sm:py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                
                {/* Breadcrumbs */}
                <div className="mb-6 flex items-center space-x-1 text-sm text-blue-200">
                    <a href="#" className="hover:underline">Explore</a>
                    <span>&rsaquo;</span>
                    <a href="#" className="hover:underline">Business</a>
                    <span>&rsaquo;</span>
                    <span className="font-semibold text-white">Finance</span>
                </div>

                {/* Title */}
                <h1 className="text-5xl sm:text-6xl font-extrabold mb-6">
                    Finance
                </h1>

                {/* Description */}
                <div className="max-w-4xl space-y-3 mb-10 text-lg sm:text-xl font-light">
                    <p>
                        Finance courses cover the fundamentals of banking, accounting, finance management, bookkeeping, corporate finance, and financial analysis.
                    </p>
                    <p>
                        Advanced topics include financial engineering, forensic accounting, and asset pricing.
                    </p>
                </div>

                {/* Category Pills/Buttons */}
                <div className="flex flex-wrap gap-3">
                    {categories.map(category => (
                        <button 
                            key={category} 
                            className="text-white border border-white hover:bg-white hover:text-blue-600 transition duration-200 py-2 px-5 font-medium text-sm rounded-lg whitespace-nowrap"
                        >
                            {category}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
}