import { Users, Target, Award, Leaf, TrendingUp, Heart } from 'lucide-react';

export default function About() {
  const values = [
    {
      icon: <Leaf className="w-8 h-8" />,
      title: 'Natural Quality',
      description: 'We use only the finest natural herbs and ingredients in our products'
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: 'Premium Excellence',
      description: 'Commitment to delivering premium quality in every bottle'
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: 'Customer First',
      description: 'Your satisfaction and wellness are our top priorities'
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: 'Innovation',
      description: 'Continuously improving while honoring traditional recipes'
    }
  ];

  const timeline = [
    { year: '2015', event: 'Founded Odogwu Bitters', description: 'Started with a vision to create premium herbal beverages' },
    { year: '2017', event: 'First Major Distribution', description: 'Expanded to multiple states across Nigeria' },
    { year: '2019', event: 'Product Line Expansion', description: 'Introduced Odogwu Hammer and Natural Herbal Collection' },
    { year: '2021', event: 'International Recognition', description: 'Received awards for quality and innovation' },
    { year: '2023', event: 'Growing Strong', description: 'Serving thousands of satisfied customers nationwide' }
  ];

  return (
    <div className="min-h-screen pt-20">
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-green-700 to-green-900 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-96 h-96 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-white rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            About Odogwu Bitters
          </h1>
          <p className="text-xl text-green-100">
            Crafting premium herbal beverages with passion, tradition, and excellence since 2015
          </p>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Story</h2>
              <p className="text-lg text-gray-700 mb-4">
                Odogwu Bitters began with a simple mission: to create premium herbal alcoholic beverages that honor traditional recipes while meeting modern quality standards. Under the umbrella of Cubana Trading and Investment Co. Ltd., we've grown from a small operation to one of Nigeria's most trusted brands.
              </p>
              <p className="text-lg text-gray-700 mb-4">
                Our name "Odogwu" means "champion" or "hero" in Igbo, reflecting our commitment to being champions in quality, taste, and customer satisfaction. Every bottle we produce carries this legacy forward.
              </p>
              <p className="text-lg text-gray-700">
                Today, we're proud to serve thousands of customers across Nigeria, delivering not just beverages, but experiences that celebrate life, wellness, and tradition.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <img
                src="https://images.pexels.com/photos/1089932/pexels-photo-1089932.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Our facility"
                className="rounded-2xl shadow-lg w-full h-64 object-cover"
              />
              <img
                src="https://images.pexels.com/photos/1267697/pexels-photo-1267697.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Our products"
                className="rounded-2xl shadow-lg w-full h-64 object-cover mt-8"
              />
              <img
                src="https://images.pexels.com/photos/1654692/pexels-photo-1654692.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Quality control"
                className="rounded-2xl shadow-lg w-full h-64 object-cover -mt-8"
              />
              <img
                src="https://images.pexels.com/photos/274222/pexels-photo-274222.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Finished product"
                className="rounded-2xl shadow-lg w-full h-64 object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <Users className="w-12 h-12 text-green-700 mx-auto mb-4" />
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Values</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow text-center"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-green-100 to-green-200 rounded-full text-green-700 mb-4">
                  {value.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <Target className="w-12 h-12 text-green-700 mx-auto mb-4" />
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Mission & Vision</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-green-50 to-white p-8 rounded-2xl border-2 border-green-200">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
              <p className="text-lg text-gray-700">
                To deliver premium herbal alcoholic beverages that combine traditional wisdom with modern excellence, while prioritizing quality, natural ingredients, and customer satisfaction in every bottle we produce.
              </p>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-white p-8 rounded-2xl border-2 border-green-200">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h3>
              <p className="text-lg text-gray-700">
                To become Africa's leading premium herbal beverage brand, recognized globally for our commitment to quality, innovation, and the celebration of cultural heritage through exceptional products.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Journey</h2>
            <p className="text-xl text-gray-600">
              Milestones that shaped our story
            </p>
          </div>

          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-green-200"></div>

            {timeline.map((item, index) => (
              <div
                key={index}
                className={`relative mb-12 ${
                  index % 2 === 0 ? 'md:pr-1/2 md:text-right' : 'md:pl-1/2 md:ml-auto md:text-left'
                }`}
              >
                <div className="bg-white p-6 rounded-xl shadow-lg inline-block max-w-md">
                  <div className="absolute top-8 left-1/2 transform -translate-x-1/2 w-4 h-4 bg-green-600 rounded-full border-4 border-white"></div>
                  <div className="text-2xl font-bold text-green-700 mb-2">{item.year}</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{item.event}</h3>
                  <p className="text-gray-600">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
