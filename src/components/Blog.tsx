import { MessageCircle, Heart } from 'lucide-react';

const Blog = () => {
  const blogs = [
    {
      publisher: 'Publisher name',
      title: 'Blog name - Lorem ipsum dolor sit amet, et varius et consectetur',
      excerpt: 'Lorem ipsum dolor sit amet, consectetur vinit varius adipiscing elit. Ullamcorper lectus turpis amet varius volutpat sed...',
      category: 'Category 01',
      comments: 0,
      likes: 12,
      image: 'https://images.pexels.com/photos/1438072/pexels-photo-1438072.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
    {
      publisher: 'Publisher name',
      title: 'Blog name - Lorem ipsum dolor sit amet, et varius et consectetur',
      excerpt: 'Lorem ipsum dolor sit amet, consectetur vinit varius adipiscing elit. Ullamcorper lectus turpis amet varius volutpat sed...',
      category: 'Category 03',
      comments: 0,
      likes: 0,
      image: 'https://images.pexels.com/photos/1181406/pexels-photo-1181406.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
    {
      publisher: 'Publisher name',
      title: 'Blog name - Lorem ipsum dolor sit amet, et varius et consectetur',
      excerpt: 'Lorem ipsum dolor sit amet, consectetur vinit varius adipiscing elit. Ullamcorper lectus turpis amet varius volutpat sed...',
      category: 'Category 02',
      comments: 0,
      likes: 0,
      image: 'https://images.pexels.com/photos/5905857/pexels-photo-5905857.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900">Our blogs</h2>
          <button className="text-blue-700 font-semibold hover:text-blue-800 transition-colors">
            SHOW ALL
          </button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogs.map((blog, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 group hover:-translate-y-2"
            >
              <div className="relative overflow-hidden">
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-white px-4 py-2 rounded-full text-sm font-semibold text-gray-700">
                  {blog.category}
                </div>
              </div>

              <div className="p-6">
                <p className="text-sm text-gray-500 mb-2">{blog.publisher}</p>
                <h3 className="font-bold text-gray-900 text-xl mb-3 line-clamp-2 group-hover:text-blue-700 transition-colors">
                  {blog.title}
                </h3>
                <p className="text-gray-600 mb-4 line-clamp-3">{blog.excerpt}</p>

                <div className="flex items-center space-x-4 text-gray-500">
                  <div className="flex items-center space-x-1">
                    <MessageCircle size={18} />
                    <span className="text-sm">{blog.comments}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Heart size={18} />
                    <span className="text-sm">{blog.likes}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blog;
