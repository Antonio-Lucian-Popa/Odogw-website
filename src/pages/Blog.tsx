import { Calendar, User, ArrowRight, Tag } from 'lucide-react';

export default function Blog() {
  const blogPosts = [
    {
      id: 1,
      title: 'The Health Benefits of Herbal Bitters',
      excerpt: 'Discover the traditional wisdom behind herbal bitters and their role in digestive health and overall wellness.',
      author: 'Dr. Adebayo Okonkwo',
      date: 'March 15, 2024',
      category: 'Health & Wellness',
      image: 'https://images.pexels.com/photos/4021808/pexels-photo-4021808.jpeg?auto=compress&cs=tinysrgb&w=800',
      readTime: '5 min read'
    },
    {
      id: 2,
      title: 'The Art of Crafting Premium Herbal Beverages',
      excerpt: 'Go behind the scenes and learn about our meticulous process of creating the perfect blend of herbs and spirits.',
      author: 'Emeka Nwosu',
      date: 'March 10, 2024',
      category: 'Production',
      image: 'https://images.pexels.com/photos/5864245/pexels-photo-5864245.jpeg?auto=compress&cs=tinysrgb&w=800',
      readTime: '7 min read'
    },
    {
      id: 3,
      title: 'Celebrating Nigerian Culture Through Traditional Drinks',
      excerpt: 'How Odogwu Bitters honors and preserves Nigerian heritage through authentic recipes and natural ingredients.',
      author: 'Ngozi Okafor',
      date: 'March 5, 2024',
      category: 'Culture',
      image: 'https://images.pexels.com/photos/3184192/pexels-photo-3184192.jpeg?auto=compress&cs=tinysrgb&w=800',
      readTime: '6 min read'
    },
    {
      id: 4,
      title: 'Sustainable Sourcing: Our Commitment to Nature',
      excerpt: 'Learn about our sustainable practices and how we source ingredients responsibly to protect the environment.',
      author: 'Ibrahim Musa',
      date: 'February 28, 2024',
      category: 'Sustainability',
      image: 'https://images.pexels.com/photos/4503273/pexels-photo-4503273.jpeg?auto=compress&cs=tinysrgb&w=800',
      readTime: '5 min read'
    },
    {
      id: 5,
      title: 'Perfect Pairings: What to Serve with Odogwu Bitters',
      excerpt: 'Expert recommendations on food pairings that complement the rich flavors of our herbal beverages.',
      author: 'Chef Yemi Alade',
      date: 'February 20, 2024',
      category: 'Food & Drink',
      image: 'https://images.pexels.com/photos/1640772/pexels-photo-1640772.jpeg?auto=compress&cs=tinysrgb&w=800',
      readTime: '4 min read'
    },
    {
      id: 6,
      title: 'The Science Behind Natural Herbal Extraction',
      excerpt: 'Understanding the scientific processes that ensure maximum potency and flavor in every bottle.',
      author: 'Dr. Chinwe Okoro',
      date: 'February 15, 2024',
      category: 'Science',
      image: 'https://images.pexels.com/photos/2280549/pexels-photo-2280549.jpeg?auto=compress&cs=tinysrgb&w=800',
      readTime: '8 min read'
    }
  ];

  const categories = ['All', 'Health & Wellness', 'Production', 'Culture', 'Sustainability', 'Food & Drink', 'Science'];

  return (
    <div className="min-h-screen pt-20">
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-900 to-gray-800">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Our Blog
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Stories, insights, and news from the world of Odogwu Bitters
          </p>
        </div>
      </section>

      <section className="py-12 px-4 sm:px-6 lg:px-8 bg-white border-b">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map((category) => (
              <button
                key={category}
                className="px-6 py-2 rounded-full font-medium bg-gray-100 text-gray-700 hover:bg-green-700 hover:text-white transition-all"
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            <div className="lg:col-span-2">
              <div className="group relative bg-white rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300">
                <div className="grid grid-cols-1 md:grid-cols-2">
                  <div className="relative h-80 md:h-auto">
                    <img
                      src={blogPosts[0].image}
                      alt={blogPosts[0].title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="bg-green-600 text-white px-4 py-1 rounded-full text-sm font-semibold">
                        Featured
                      </span>
                    </div>
                  </div>
                  <div className="p-8 flex flex-col justify-center">
                    <div className="flex items-center space-x-4 text-sm text-gray-600 mb-4">
                      <span className="flex items-center space-x-1">
                        <Tag className="w-4 h-4" />
                        <span>{blogPosts[0].category}</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <Calendar className="w-4 h-4" />
                        <span>{blogPosts[0].date}</span>
                      </span>
                    </div>
                    <h2 className="text-3xl font-bold text-gray-900 mb-4 group-hover:text-green-700 transition-colors">
                      {blogPosts[0].title}
                    </h2>
                    <p className="text-gray-600 mb-6">{blogPosts[0].excerpt}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <User className="w-5 h-5 text-gray-400" />
                        <span className="text-sm text-gray-600">{blogPosts[0].author}</span>
                      </div>
                      <button className="inline-flex items-center space-x-2 text-green-700 font-semibold hover:text-green-800 transition-colors">
                        <span>Read More</span>
                        <ArrowRight className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.slice(1).map((post) => (
              <article
                key={post.id}
                className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                  <div className="absolute top-4 left-4">
                    <span className="bg-white/90 text-gray-900 px-3 py-1 rounded-full text-xs font-semibold">
                      {post.category}
                    </span>
                  </div>
                  <div className="absolute bottom-4 left-4 text-white text-sm">
                    {post.readTime}
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-center space-x-3 text-sm text-gray-600 mb-3">
                    <span className="flex items-center space-x-1">
                      <Calendar className="w-4 h-4" />
                      <span>{post.date}</span>
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-green-700 transition-colors line-clamp-2">
                    {post.title}
                  </h3>

                  <p className="text-gray-600 mb-4 line-clamp-3">{post.excerpt}</p>

                  <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <div className="flex items-center space-x-2">
                      <User className="w-4 h-4 text-gray-400" />
                      <span className="text-sm text-gray-600">{post.author}</span>
                    </div>
                    <button className="text-green-700 font-semibold hover:text-green-800 transition-colors flex items-center space-x-1">
                      <span className="text-sm">Read</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="text-center mt-12">
            <button className="bg-gradient-to-r from-green-700 to-green-800 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:from-green-800 hover:to-green-900 transition-all shadow-lg">
              Load More Articles
            </button>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Subscribe to Our Newsletter
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Get the latest news, articles, and updates delivered straight to your inbox
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
            <input
              type="email"
              placeholder="Enter your email address"
              className="flex-1 px-6 py-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            <button className="bg-green-700 text-white px-8 py-4 rounded-lg font-semibold hover:bg-green-800 transition-colors whitespace-nowrap">
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
