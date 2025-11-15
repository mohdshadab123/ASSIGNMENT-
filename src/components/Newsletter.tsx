import { ArrowRight } from 'lucide-react';
import { useState } from 'react';

const Newsletter = () => {
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Newsletter email:', email);
  };

  return (
    <section className="py-20 bg-gray-800 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-gray-800 via-gray-900 to-blue-900 opacity-90"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <div className="mb-8">
            <span className="inline-block px-4 py-2 bg-blue-700 text-white rounded-full text-sm font-semibold mb-4">
              certified
            </span>
          </div>

          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            Start learning new skills today and pursue your passion
          </h2>

          <p className="text-gray-300 text-lg mb-8">
            Join the community of global learners and start exploring today.
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 justify-center">
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 max-w-md px-6 py-4 border-2 border-gray-600 bg-gray-700 text-white placeholder-gray-400 rounded-full focus:border-blue-700 focus:outline-none transition-all"
            />
            <button
              type="submit"
              className="px-8 py-4 bg-white text-gray-900 rounded-full hover:bg-gray-100 transition-all duration-300 font-semibold flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl"
            >
              <span>Get Started</span>
              <ArrowRight size={20} />
            </button>
          </form>

          <p className="text-gray-400 text-sm mt-8">
            Choose from a variety of classes from around the world.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
