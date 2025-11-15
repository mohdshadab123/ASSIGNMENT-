import { Star, ArrowRight } from 'lucide-react';
import { useState } from 'react';

const DiscoverClasses = () => {
  const [currency, setCurrency] = useState('INR');

  const classes = [
    {
      category: 'Language',
      title: 'Class name - Lorem ipsum sit elit varsit lectusi sit amet',
      instructor: 'John Doe',
      rating: 4.7,
      description: 'Lorem ipsum dolor sit amet, varius consectetur varius entat consectet adipiscing elit. Ullamcorper...',
      price: currency === 'NOK' ? 'kr1000' : '₹1,499',
      originalPrice: currency === 'NOK' ? 'kr2000' : null,
      discount: currency === 'NOK' ? '60% off' : null,
      image: 'https://images.pexels.com/photos/4145354/pexels-photo-4145354.jpeg?auto=compress&cs=tinysrgb&w=400',
    },
    {
      category: 'Language',
      title: 'Class name - Lorem ipsum sit elit varsit lectusi sit amet',
      instructor: 'John Doe',
      rating: 4.7,
      description: 'Lorem ipsum dolor sit amet, varius consectetur varius entat consectet adipiscing elit. Ullamcorper...',
      price: currency === 'NOK' ? 'kr1000' : '₹1,499',
      originalPrice: currency === 'NOK' ? 'kr2000' : null,
      discount: currency === 'NOK' ? '60% off' : null,
      image: 'https://images.pexels.com/photos/5905857/pexels-photo-5905857.jpeg?auto=compress&cs=tinysrgb&w=400',
    },
    {
      category: 'Language',
      title: 'Class name - Lorem ipsum sit elit varsit lectusi sit amet',
      instructor: 'John Doe',
      rating: 4.7,
      description: 'Lorem ipsum dolor sit amet, varius consectetur varius entat consectet adipiscing elit. Ullamcorper...',
      price: '₹1,499',
      originalPrice: null,
      discount: null,
      image: 'https://images.pexels.com/photos/8500000/pexels-photo-8500000.jpeg?auto=compress&cs=tinysrgb&w=400',
    },
    {
      category: 'Language',
      title: 'Class name - Lorem ipsum sit elit varsit lectusi sit amet',
      instructor: 'John Doe',
      rating: 4.7,
      description: 'Lorem ipsum dolor sit amet, varius consectetur varius entat consectet adipiscing elit. Ullamcorper...',
      price: '₹1,499',
      originalPrice: '₹1,499',
      discount: '60% off',
      image: 'https://images.pexels.com/photos/4145190/pexels-photo-4145190.jpeg?auto=compress&cs=tinysrgb&w=400',
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4 md:mb-0">Discover classes</h2>
          <div className="flex items-center space-x-4">
            <span className="text-gray-600">Show prices in:</span>
            <select
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
              className="px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-700 focus:outline-none"
            >
              <option value="NOK">NOK</option>
              <option value="INR">INR</option>
            </select>
            <button className="text-blue-700 font-semibold hover:text-blue-800 transition-colors">
              SHOW ALL
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {classes.map((classItem, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 group hover:-translate-y-2"
            >
              <div className="relative overflow-hidden">
                <img
                  src={classItem.image}
                  alt={classItem.title}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-white px-3 py-1 rounded-full text-sm font-semibold text-gray-700">
                  {classItem.category}
                </div>
                {classItem.discount && (
                  <div className="absolute top-4 right-4 bg-coral-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    {classItem.discount}
                  </div>
                )}
              </div>

              <div className="p-6">
                <h3 className="font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-blue-700 transition-colors">
                  {classItem.title}
                </h3>
                <div className="flex items-center space-x-2 mb-3">
                  <span className="text-sm text-gray-600">by {classItem.instructor}</span>
                  <div className="flex items-center space-x-1">
                    <Star size={16} className="fill-yellow-400 text-yellow-400" />
                    <span className="text-sm font-semibold">{classItem.rating}</span>
                  </div>
                </div>
                <p className="text-gray-600 text-sm mb-4 line-clamp-3">{classItem.description}</p>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    {classItem.originalPrice && (
                      <span className="text-gray-400 line-through text-sm">{classItem.originalPrice}</span>
                    )}
                    <span className="text-2xl font-bold text-gray-900">{classItem.price}</span>
                  </div>
                  <button className="px-4 py-2 bg-blue-700 text-white rounded-full hover:bg-blue-800 transition-all duration-300 text-sm font-semibold">
                    Enroll now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DiscoverClasses;
