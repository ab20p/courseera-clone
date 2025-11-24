import React from 'react';

// Mock Data for Footer Links
const FOOTER_LINKS = {
    Coursera: [
        "About", 
        "What We Offer", 
        "Leadership", 
        "Careers", 
        "Catalog", 
        "Coursera Plus", 
        "Professional Certificates", 
        "MasterTrack® Certificates", 
        "Degrees", 
        "For Enterprise", 
        "For Government", 
        "For Campus", 
        "Become a Partner", 
        "Social Impact"
    ],
    Community: [
        "Learners", 
        "Partners", 
        "Beta Testers", 
        "Blog", 
        "The Coursera Podcast", 
        "Tech Blog"
    ],
    More: [
        "Press", 
        "Investors", 
        "Terms", 
        "Privacy", 
        "Help", 
        "Accessibility", 
        "Contact", 
        "Articles", 
        "Directory", 
        "Affiliates", 
        "Modern Slavery Statement", 
        "Manage Cookie Preferences"
    ]
};

// Sub-Component for a single column of links
const FooterColumn = ({ title, links }) => (
    <div className="space-y-3">
        <h3 className="text-lg font-bold text-gray-800 mb-4">{title}</h3>
        <ul className="space-y-3">
            {links.map((link, index) => (
                <li key={index}>
                    <a 
                        href="#" 
                        className="text-gray-600 hover:text-blue-600 transition duration-150 text-sm"
                    >
                        {link}
                    </a>
                </li>
            ))}
        </ul>
    </div>
);

const Footer = () => {
  return (
    <footer className="bg-gray-100 border-t border-gray-200 py-12 sm:py-16 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-5 gap-10 md:gap-8">
          
          {/* Column 1: Coursera Links (Takes up 1 column on md+) */}
          <div className="md:col-span-1">
            <FooterColumn title="Coursera" links={FOOTER_LINKS.Coursera} />
          </div>

          {/* Column 2: Community Links (Takes up 1 column on md+) */}
          <div className="md:col-span-1">
            <FooterColumn title="Community" links={FOOTER_LINKS.Community} />
          </div>

          {/* Column 3: More Links (Takes up 1 column on md+) */}
          <div className="md:col-span-1">
            <FooterColumn title="More" links={FOOTER_LINKS.More} />
          </div>

          {/* Column 4: App Badges and B Corp Logo (Takes up 2 columns on md+) */}
          <div className="md:col-span-2 space-y-8 mt-4 md:mt-0">
            
            {/* App Store Badges */}
            <div className="flex flex-col space-y-4 max-w-xs md:max-w-none">
              <a href="#">
                <img 
                  src="/logo1.png" 
                  alt="Download on the App Store" 
                  className="w-40 h-auto rounded-lg shadow-md hover:shadow-lg transition duration-300"
                  onError={(e) => { e.target.onerror = null; e.target.src = "/logo1.png"; }}
                />
              </a>
              <a href="#">
                <img 
                  src="/logo2.png" 
                  alt="Get it on Google Play" 
                  className="w-40 h-auto rounded-lg shadow-md hover:shadow-lg transition duration-300"
                  onError={(e) => { e.target.onerror = null; e.target.src = "/logo2.png"; }}
                />
              </a>
            </div>

            {/* Certified B Corp Logo */}
            <div className="pt-4">
              <img 
                src="/blogo.png" 
                alt="Certified B Corporation" 
                className="w-24 h-auto"
                onError={(e) => { e.target.onerror = null; e.target.src = "/blogo.png"; }}
              />
            </div>

          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;