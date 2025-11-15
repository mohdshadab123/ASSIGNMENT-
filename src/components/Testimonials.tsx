const Testimonials = () => {
  const testimonials = [
    {
      name: 'Karandeep',
      text: 'It is nice to be on an international platform where there are teachers from around the world.',
      image: 'https://images.pexels.com/photos/3768894/pexels-photo-3768894.jpeg?auto=compress&cs=tinysrgb&w=300',
    },
    {
      name: 'Kalpana',
      text: 'The best thing about these classes is that they are live and interactive. They have classes which help us to learn specialties and famous activities from other countries as well.',
      image: null,
      highlight: true,
    },
    {
      name: 'Kirti',
      text: 'As a student, I get to explore and learn about the different cultural specialties of another country with native teachers.',
      image: 'https://images.pexels.com/photos/3756681/pexels-photo-3756681.jpeg?auto=compress&cs=tinysrgb&w=300',
    },
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center text-gray-900 mb-4">
          Love from community
        </h2>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto mt-12">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className={`p-8 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 group hover:-translate-y-2 ${
                testimonial.highlight ? 'bg-gray-300' : 'bg-white'
              }`}
            >
              {testimonial.image && (
                <div className="flex justify-center mb-6">
                  <div className="w-20 h-20 rounded-full overflow-hidden border-4 border-white shadow-lg">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              )}

              {testimonial.highlight && (
                <div className="flex justify-center mb-6">
                  <div className="w-20 h-20 rounded-full bg-white flex items-center justify-center shadow-lg">
                    <div className="w-16 h-16 rounded-full bg-coral-400 flex items-center justify-center">
                      <span className="text-white text-2xl font-bold">K</span>
                    </div>
                  </div>
                </div>
              )}

              <p className="text-gray-700 leading-relaxed mb-6 text-center italic">
                "{testimonial.text}"
              </p>

              <p className="text-center font-bold text-gray-900">{testimonial.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
