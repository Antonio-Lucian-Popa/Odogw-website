import { Check, Zap, Crown, Star, TrendingUp } from 'lucide-react';

export default function Pricing() {
  const pricingPlans = [
    {
      name: 'Starter Pack',
      icon: <Star className="w-8 h-8" />,
      price: '₦15,000',
      description: 'Perfect for first-time buyers',
      features: [
        '3 bottles of your choice',
        'Free delivery within Lagos',
        'Product information guide',
        'Email support',
        'Valid for 30 days'
      ],
      popular: false,
      color: 'from-gray-600 to-gray-700'
    },
    {
      name: 'Premium Pack',
      icon: <Zap className="w-8 h-8" />,
      price: '₦45,000',
      description: 'Most popular choice',
      features: [
        '10 bottles mixed selection',
        'Free nationwide delivery',
        'Priority customer support',
        'Exclusive product samples',
        'Valid for 60 days',
        'Special gift packaging',
        '10% discount on next order'
      ],
      popular: true,
      color: 'from-green-600 to-green-700'
    },
    {
      name: 'Business Pack',
      icon: <Crown className="w-8 h-8" />,
      price: '₦120,000',
      description: 'For retailers and bulk buyers',
      features: [
        '30 bottles mixed selection',
        'Free nationwide delivery',
        '24/7 dedicated support',
        'Exclusive business pricing',
        'Valid for 90 days',
        'Marketing materials included',
        'Quarterly special offers',
        'Partnership benefits',
        'Custom branding options'
      ],
      popular: false,
      color: 'from-yellow-600 to-orange-600'
    }
  ];

  const customOrders = [
    {
      title: 'Event Catering',
      description: 'Special pricing for weddings, parties, and corporate events',
      minOrder: 'Minimum 50 bottles'
    },
    {
      title: 'Restaurant Partnership',
      description: 'Wholesale pricing for restaurants and bars',
      minOrder: 'Monthly subscription available'
    },
    {
      title: 'Distribution Rights',
      description: 'Become an authorized distributor in your region',
      minOrder: 'Contact for details'
    }
  ];

  return (
    <div className="min-h-screen pt-20">
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-green-700 to-green-900 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-96 h-96 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-white rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <TrendingUp className="w-16 h-16 text-white mx-auto mb-6" />
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Simple, Transparent Pricing
          </h1>
          <p className="text-xl text-green-100">
            Choose the perfect package for your needs. All prices include VAT.
          </p>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pricingPlans.map((plan, index) => (
              <div
                key={index}
                className={`relative bg-white rounded-3xl shadow-xl overflow-hidden transition-all duration-300 hover:shadow-2xl ${
                  plan.popular ? 'transform md:-translate-y-4 border-4 border-green-500' : ''
                }`}
              >
                {plan.popular && (
                  <div className="absolute top-0 right-0 bg-green-600 text-white px-6 py-2 rounded-bl-2xl font-semibold text-sm">
                    Most Popular
                  </div>
                )}

                <div className={`bg-gradient-to-br ${plan.color} p-8 text-white`}>
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-full mb-4">
                    {plan.icon}
                  </div>
                  <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                  <p className="text-sm opacity-90 mb-6">{plan.description}</p>
                  <div className="flex items-baseline">
                    <span className="text-5xl font-bold">{plan.price}</span>
                  </div>
                </div>

                <div className="p-8">
                  <ul className="space-y-4 mb-8">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start space-x-3">
                        <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    className={`w-full py-4 rounded-xl font-semibold transition-all duration-300 ${
                      plan.popular
                        ? 'bg-gradient-to-r from-green-600 to-green-700 text-white hover:from-green-700 hover:to-green-800 shadow-lg'
                        : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                    }`}
                  >
                    Order Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Custom Orders</h2>
            <p className="text-xl text-gray-600">
              Special pricing for bulk orders and business partnerships
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {customOrders.map((order, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-gray-50 to-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow border border-gray-200"
              >
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{order.title}</h3>
                <p className="text-gray-600 mb-4">{order.description}</p>
                <div className="inline-block bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-semibold mb-6">
                  {order.minOrder}
                </div>
                <button className="w-full bg-gray-900 text-white py-3 rounded-lg font-semibold hover:bg-gray-800 transition-colors">
                  Get Quote
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
          </div>

          <div className="space-y-6">
            <div className="bg-white p-6 rounded-2xl shadow-md">
              <h3 className="text-xl font-bold text-gray-900 mb-2">Do you offer discounts for bulk orders?</h3>
              <p className="text-gray-600">
                Yes! We offer special pricing for orders of 50 bottles or more. Contact our sales team for a custom quote.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-md">
              <h3 className="text-xl font-bold text-gray-900 mb-2">What payment methods do you accept?</h3>
              <p className="text-gray-600">
                We accept bank transfers, card payments, and mobile money. Payment is required before delivery.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-md">
              <h3 className="text-xl font-bold text-gray-900 mb-2">How long does delivery take?</h3>
              <p className="text-gray-600">
                Lagos deliveries typically take 1-2 business days. Nationwide delivery takes 3-5 business days.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-md">
              <h3 className="text-xl font-bold text-gray-900 mb-2">Can I mix and match products?</h3>
              <p className="text-gray-600">
                Absolutely! All our packages allow you to choose any combination of products from our range.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-md">
              <h3 className="text-xl font-bold text-gray-900 mb-2">What's your return policy?</h3>
              <p className="text-gray-600">
                We offer a satisfaction guarantee. If you're not happy with your order, contact us within 7 days for a resolution.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-green-700 to-green-900">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Still Have Questions?
          </h2>
          <p className="text-xl text-green-100 mb-8">
            Our team is here to help you find the perfect package for your needs
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-green-900 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-colors shadow-xl">
              Contact Sales
            </button>
            <button className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white hover:text-green-900 transition-colors">
              View Products
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
