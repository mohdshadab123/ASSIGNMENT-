import { ArrowRight } from 'lucide-react';

const BecomeTeacher = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative animate-fadeIn">
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-yellow-300 rounded-full opacity-50"></div>
            <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-coral-400 rounded-full opacity-50"></div>
            <div className="absolute top-1/3 left-1/4 w-16 h-16 bg-green-300 rounded-full opacity-30"></div>

            <div className="relative bg-white rounded-[3rem] overflow-hidden shadow-2xl">
              <img
                src="https://images.pexels.com/photos/5212317/pexels-photo-5212317.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Become a teacher"
                className="w-full h-auto object-cover"
              />
            </div>

            <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-white rounded-full shadow-lg"></div>
            <div className="absolute top-1/4 -right-4 w-12 h-12 bg-white rounded-full shadow-lg"></div>
            <div className="absolute top-10 -left-6 w-10 h-10 bg-white rounded-full shadow-md"></div>
          </div>

          <div>
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Become a certified teacher
            </h2>

            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
              We only have the best and trusted teachers from the globe. Join us if you have the skill and passion to share it.
            </p>

            <ul className="space-y-4 mb-8">
              <li className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-blue-700 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-white text-xs">✓</span>
                </div>
                <span className="text-gray-700">Make your own schedule</span>
              </li>
              <li className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-blue-700 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-white text-xs">✓</span>
                </div>
                <span className="text-gray-700">Teach students on an international platform</span>
              </li>
              <li className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-blue-700 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-white text-xs">✓</span>
                </div>
                <span className="text-gray-700">
                  Become part of an international community of passionate educators
                </span>
              </li>
            </ul>

            <button className="px-8 py-4 bg-blue-700 text-white rounded-full hover:bg-blue-800 transition-all duration-300 font-semibold flex items-center space-x-2 shadow-lg hover:shadow-xl">
              <span>start teaching</span>
              <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BecomeTeacher;
