import { Facebook, Instagram, Linkedin, Twitter, Youtube } from 'lucide-react';

const Footer = () => {
  const learnLinks = [
    'all classes',
    'class categories',
  ];

  const categories = [
    'Language',
    'Cooking',
    'Music',
    'Arts & Craft',
    'Yoga',
    'Academic',
    'Back to roots',
    'funteresting',
  ];

  const teachLinks = [
    'Become a teacher',
    'sell your products with us',
  ];

  const companyLinks = [
    'About',
    'Careers',
    'Blog',
    'Contact',
    'Privacy Policy',
    'Terms & Conditions',
    'Refund Policy',
  ];

  return (
    <footer className="bg-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          <div>
            <h4 className="font-bold text-gray-900 mb-4 uppercase text-sm">Learn</h4>
            <ul className="space-y-2">
              {learnLinks.map((link, index) => (
                <li key={index}>
                  <a href="#" className="text-gray-600 hover:text-blue-700 transition-colors">
                    {link}
                  </a>
                </li>
              ))}
              <li className="pt-4">
                <div className="relative">
                  <img
                    src="https://images.pexels.com/photos/1438072/pexels-photo-1438072.jpeg?auto=compress&cs=tinysrgb&w=200&h=150"
                    alt="Classes"
                    className="w-full h-32 object-cover rounded-lg"
                  />
                </div>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-gray-900 mb-4 uppercase text-sm">Categories</h4>
            <ul className="space-y-2">
              {categories.map((category, index) => (
                <li key={index}>
                  <a href="#" className="text-gray-600 hover:text-blue-700 transition-colors">
                    {category}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-gray-900 mb-4 uppercase text-sm">Teach</h4>
            <ul className="space-y-2">
              {teachLinks.map((link, index) => (
                <li key={index}>
                  <a href="#" className="text-gray-600 hover:text-blue-700 transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-gray-900 mb-4 uppercase text-sm">company</h4>
            <ul className="space-y-2">
              {companyLinks.map((link, index) => (
                <li key={index}>
                  <a href="#" className="text-gray-600 hover:text-blue-700 transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-200 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-4 md:mb-0">
              <p className="text-gray-600 text-sm">
                Made with ❤ by SimplePlan
              </p>
              <p className="text-gray-500 text-sm mt-1">
                Project 2021. All rights reserved.
              </p>
            </div>

            <div className="flex space-x-4">
              <a
                href="#"
                className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-600 hover:bg-blue-700 hover:text-white transition-all duration-300"
              >
                <Facebook size={20} />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-600 hover:bg-blue-700 hover:text-white transition-all duration-300"
              >
                <Instagram size={20} />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-600 hover:bg-blue-700 hover:text-white transition-all duration-300"
              >
                <Twitter size={20} />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-600 hover:bg-blue-700 hover:text-white transition-all duration-300"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-600 hover:bg-blue-700 hover:text-white transition-all duration-300"
              >
                <Youtube size={20} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
