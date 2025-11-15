import { useState } from 'react';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Email submitted:', email);
  };

  return (
    <section className="relative pt-32 pb-20 overflow-hidden bg-gradient-to-br from-blue-50 via-white to-green-50">
      <div className="absolute top-0 left-0 w-96 h-96 bg-green-200 rounded-full filter blur-3xl opacity-30 -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-coral-200 rounded-full filter blur-3xl opacity-30 translate-x-1/3 translate-y-1/3"></div>

      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="animate-slideInLeft">
            <div className="flex items-center space-x-4 mb-6">
              <span className="text-coral-500 font-semibold text-lg">Hobbynes</span>
              <span className="text-gray-400">|</span>
              <span className="text-gray-700 font-medium">Happiness</span>
              <span className="text-red-500">❤</span>
              <span className="text-gray-700 font-medium">Home</span>
            </div>

            <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Explore. Enroll. Have Fun. Repeat -
              <span className="block mt-2 text-blue-700">here hobby meets happiness</span>
            </h1>

            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
              A Nordic startup which brings incredibly interesting hobbies from around the world to people of all ages.
            </p>

            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 mb-6">
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 px-6 py-4 border-2 border-gray-200 rounded-full focus:border-blue-700 focus:outline-none transition-all"
              />
              <button
                type="submit"
                className="px-8 py-4 bg-blue-700 text-white rounded-full hover:bg-blue-800 transition-all duration-300 font-semibold flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl"
              >
                <span>start exploring</span>
                <ArrowRight size={20} />
              </button>
            </form>
          </div>

          <div className="relative animate-slideInRight">
            <div className="relative">
              <div className="absolute -top-10 -left-10 w-40 h-40 bg-yellow-300 rounded-full opacity-50"></div>
              <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-coral-400 rounded-full opacity-50"></div>
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-green-300 rounded-full opacity-30"></div>

              <div className="relative bg-white rounded-[3rem] overflow-hidden shadow-2xl">
                <img
                  src="https://images.pexels.com/photos/4145356/pexels-photo-4145356.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Family learning together"
                  className="w-full h-auto object-cover"
                />
              </div>

              <div className="absolute -bottom-4 -right-4 w-16 h-16 bg-white rounded-full shadow-lg"></div>
              <div className="absolute top-1/4 -left-4 w-12 h-12 bg-white rounded-full shadow-lg"></div>
              <div className="absolute top-10 -right-6 w-10 h-10 bg-white rounded-full shadow-md"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
