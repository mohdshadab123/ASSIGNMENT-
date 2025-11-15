import { BookOpen, Users, Clock, CreditCard } from 'lucide-react';

const IconFeatures = () => {
  const features = [
    {
      icon: <BookOpen size={48} strokeWidth={1.5} />,
      title: 'Learn something new',
      description: 'Explore your passion and go beyond the physical and mental boundaries of time, age, gender or geography.',
    },
    {
      icon: <Users size={48} strokeWidth={1.5} />,
      title: 'Skilled & Passionate Teachers',
      description: 'We offers Interactive classes by experts who are qualified and trusted.',
    },
    {
      icon: <Clock size={48} strokeWidth={1.5} />,
      title: 'Take classes anytime, anywhere',
      description: 'Join sessions at your own convenience and pace, from the comforts of your home.',
    },
    {
      icon: <CreditCard size={48} strokeWidth={1.5} />,
      title: 'Pay as you go',
      description: 'No enrollment fee for our classes. You only pay for the classes that you take. Your payment is Safe and secure with us.',
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="text-center group hover:-translate-y-2 transition-all duration-300"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="inline-flex items-center justify-center w-24 h-24 mb-6 text-gray-700 group-hover:text-blue-700 transition-colors duration-300">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default IconFeatures;
