const Features = () => {
  const features = [
    {
      icon: '🎓',
      title: 'Interactive live online classes at your convenient time slots',
    },
    {
      icon: '👥',
      title: 'Learning from passionate, talented and trusted teachers',
    },
    {
      icon: '🌍',
      title: 'Cross country sharing of interesting and unique hobbies from across the world',
    },
    {
      icon: '👤',
      title: 'Age no bar for enroling into your cherished hobby or activity classes',
    },
    {
      icon: '💰',
      title: 'Transparent and structured fee payment options',
    },
    {
      icon: '🎨',
      title: 'Contributing to the revival and nurturing of traditional art forms',
    },
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">
          Six reasons to choose our class
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 group hover:-translate-y-1"
            >
              <div className="flex items-start space-x-4">
                <div className="text-4xl flex-shrink-0">{feature.icon}</div>
                <p className="text-gray-700 leading-relaxed group-hover:text-gray-900 transition-colors">
                  {feature.title}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
