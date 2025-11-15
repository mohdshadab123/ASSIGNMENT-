import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';

const Teachers = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const teachers = [
    {
      name: 'Karandeep',
      subject: 'yoga',
      image: 'https://images.pexels.com/photos/3768894/pexels-photo-3768894.jpeg?auto=compress&cs=tinysrgb&w=400',
    },
    {
      name: 'Asier',
      subject: 'arts & craft',
      image: 'https://images.pexels.com/photos/3785079/pexels-photo-3785079.jpeg?auto=compress&cs=tinysrgb&w=400',
    },
    {
      name: 'Marius Neilson',
      subject: 'academics',
      image: 'https://images.pexels.com/photos/3760607/pexels-photo-3760607.jpeg?auto=compress&cs=tinysrgb&w=400',
    },
    {
      name: 'Julia Roberts',
      subject: 'Arts & Craft',
      image: 'https://images.pexels.com/photos/3756681/pexels-photo-3756681.jpeg?auto=compress&cs=tinysrgb&w=400',
    },
    {
      name: 'Matthew Owen',
      subject: 'ACademic',
      image: 'https://images.pexels.com/photos/3777943/pexels-photo-3777943.jpeg?auto=compress&cs=tinysrgb&w=400',
    },
    {
      name: 'Dave Lee',
      subject: 'Music',
      image: 'https://images.pexels.com/photos/3778603/pexels-photo-3778603.jpeg?auto=compress&cs=tinysrgb&w=400',
    },
    {
      name: 'Nichola',
      subject: 'language',
      image: 'https://images.pexels.com/photos/3762800/pexels-photo-3762800.jpeg?auto=compress&cs=tinysrgb&w=400',
    },
  ];

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? teachers.length - 4 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev >= teachers.length - 4 ? 0 : prev + 1));
  };

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">Meet our teachers</h2>

        <div className="relative">
          <div className="flex items-center justify-center space-x-6 mb-8">
            <button
              onClick={handlePrev}
              className="p-3 rounded-full border-2 border-gray-300 hover:border-blue-700 hover:bg-blue-700 hover:text-white transition-all duration-300"
            >
              <ChevronLeft size={24} />
            </button>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl">
              {teachers.slice(currentIndex, currentIndex + 4).map((teacher, index) => (
                <div
                  key={index}
                  className="text-center group cursor-pointer"
                >
                  <div className="relative overflow-hidden rounded-2xl mb-4 aspect-[3/4] shadow-lg hover:shadow-2xl transition-all duration-300 group-hover:-translate-y-2">
                    <img
                      src={teacher.image}
                      alt={teacher.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                  <h3 className="font-bold text-gray-900 text-lg group-hover:text-blue-700 transition-colors">
                    {teacher.name}
                  </h3>
                  <p className="text-gray-600 capitalize">{teacher.subject}</p>
                </div>
              ))}
            </div>

            <button
              onClick={handleNext}
              className="p-3 rounded-full border-2 border-gray-300 hover:border-blue-700 hover:bg-blue-700 hover:text-white transition-all duration-300"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Teachers;
