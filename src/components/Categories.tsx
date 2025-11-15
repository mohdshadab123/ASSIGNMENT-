const Categories = () => {
  const categories = [
    {
      name: 'Language',
      image: 'https://images.pexels.com/photos/5212317/pexels-photo-5212317.jpeg?auto=compress&cs=tinysrgb&w=400',
      color: 'from-blue-400 to-blue-600',
    },
    {
      name: 'Cooking',
      image: 'https://images.pexels.com/photos/4259140/pexels-photo-4259140.jpeg?auto=compress&cs=tinysrgb&w=400',
      color: 'from-orange-400 to-orange-600',
    },
    {
      name: 'Music',
      image: 'https://images.pexels.com/photos/7521943/pexels-photo-7521943.jpeg?auto=compress&cs=tinysrgb&w=400',
      color: 'from-purple-400 to-purple-600',
    },
    {
      name: 'Arts & Craft',
      image: 'https://images.pexels.com/photos/6941001/pexels-photo-6941001.jpeg?auto=compress&cs=tinysrgb&w=400',
      color: 'from-pink-400 to-pink-600',
    },
    {
      name: 'Yoga',
      image: 'https://images.pexels.com/photos/3822621/pexels-photo-3822621.jpeg?auto=compress&cs=tinysrgb&w=400',
      color: 'from-green-400 to-green-600',
    },
    {
      name: 'Academics',
      image: 'https://images.pexels.com/photos/8500671/pexels-photo-8500671.jpeg?auto=compress&cs=tinysrgb&w=400',
      color: 'from-yellow-400 to-yellow-600',
    },
    {
      name: 'Back to Roots',
      image: 'https://images.pexels.com/photos/5638730/pexels-photo-5638730.jpeg?auto=compress&cs=tinysrgb&w=400',
      color: 'from-red-400 to-red-600',
    },
    {
      name: 'Funteresting',
      image: 'https://images.pexels.com/photos/8613089/pexels-photo-8613089.jpeg?auto=compress&cs=tinysrgb&w=400',
      color: 'from-teal-400 to-teal-600',
    },
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">Browse by category</h2>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {categories.map((category, index) => (
            <div
              key={index}
              className="group cursor-pointer"
            >
              <div className="relative overflow-hidden rounded-2xl aspect-square shadow-md hover:shadow-2xl transition-all duration-300 group-hover:-translate-y-2">
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-40 group-hover:opacity-50 transition-opacity duration-300`}></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <h3 className="text-white text-2xl font-bold text-center px-4">{category.name}</h3>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;
