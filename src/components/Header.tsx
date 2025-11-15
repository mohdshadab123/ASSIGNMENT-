import { useState, useEffect } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';

const Header = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSticky, setIsSticky] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsSticky(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const categories = [
    { name: 'Language', subcategories: ['All', 'Indian', 'Norwegian', 'Category 04'] },
    { name: 'Cooking', subcategories: ['All', 'Indian', 'Norwegian', 'Category 04'] },
    { name: 'Music', subcategories: [] },
    { name: 'Arts & Craft', subcategories: [] },
    { name: 'Yoga', subcategories: [] },
    { name: 'Academic', subcategories: [] },
    { name: 'Back to Roots', subcategories: [] },
    { name: 'Funteresting', subcategories: [] },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isSticky ? 'bg-white shadow-md py-3' : 'bg-white py-4'}`}>
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between">
          <div className="text-2xl font-bold text-blue-700">Logo</div>

          <nav className="hidden lg:flex items-center space-x-8">
            <div className="relative">
              <button
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="flex items-center space-x-2 text-gray-700 hover:text-blue-700 transition-colors font-medium"
              >
                <span>CATEGORIES</span>
                <ChevronDown size={18} className={`transition-transform duration-300 ${isDropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              {isDropdownOpen && (
                <div className="absolute top-full left-0 mt-4 bg-white shadow-2xl rounded-lg p-8 min-w-[600px] animate-fadeIn">
                  <div className="grid grid-cols-2 gap-8">
                    <div>
                      {categories.slice(0, 4).map((category) => (
                        <div key={category.name} className="mb-4">
                          <button className="text-left text-blue-700 font-semibold hover:text-coral-500 transition-colors text-lg">
                            {category.name}
                          </button>
                          {category.subcategories.length > 0 && (
                            <div className="ml-4 mt-2 space-y-2">
                              {category.subcategories.map((sub) => (
                                <a key={sub} href="#" className="block text-gray-600 hover:text-coral-500 transition-colors">
                                  {sub}
                                </a>
                              ))}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                    <div>
                      {categories.slice(4).map((category) => (
                        <div key={category.name} className="mb-4">
                          <button className="text-left text-blue-700 font-semibold hover:text-coral-500 transition-colors text-lg">
                            {category.name}
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
            <a href="#teach" className="text-gray-700 hover:text-blue-700 transition-colors font-medium">
              TEACH
            </a>
          </nav>

          <div className="hidden lg:flex items-center space-x-4">
            <button className="px-6 py-2 border-2 border-blue-700 text-blue-700 rounded-full hover:bg-blue-700 hover:text-white transition-all duration-300 font-medium">
              LOGIN
            </button>
            <button className="px-6 py-2 bg-blue-700 text-white rounded-full hover:bg-blue-800 transition-all duration-300 font-medium">
              SIGNUP
            </button>
          </div>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden text-gray-700"
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {isMobileMenuOpen && (
          <div className="lg:hidden mt-4 pb-4 animate-fadeIn">
            <nav className="flex flex-col space-y-4">
              <button
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="flex items-center justify-between text-gray-700 font-medium"
              >
                <span>CATEGORIES</span>
                <ChevronDown size={18} className={`transition-transform duration-300 ${isDropdownOpen ? 'rotate-180' : ''}`} />
              </button>
              {isDropdownOpen && (
                <div className="pl-4 space-y-2">
                  {categories.map((category) => (
                    <a key={category.name} href="#" className="block text-blue-700 hover:text-coral-500 transition-colors">
                      {category.name}
                    </a>
                  ))}
                </div>
              )}
              <a href="#teach" className="text-gray-700 font-medium">TEACH</a>
              <button className="px-6 py-2 border-2 border-blue-700 text-blue-700 rounded-full hover:bg-blue-700 hover:text-white transition-all duration-300 font-medium">
                LOGIN
              </button>
              <button className="px-6 py-2 bg-blue-700 text-white rounded-full hover:bg-blue-800 transition-all duration-300 font-medium">
                SIGNUP
              </button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
