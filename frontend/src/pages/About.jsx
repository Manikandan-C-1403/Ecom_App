import { ShoppingBag, Users, Award, Truck, Shield, HeadphonesIcon } from 'lucide-react'

const About = () => {
  const features = [
    {
      icon: <ShoppingBag className="w-8 h-8" />,
      title: 'Wide Selection',
      description: 'Browse thousands of products across multiple categories'
    },
    {
      icon: <Truck className="w-8 h-8" />,
      title: 'Fast Shipping',
      description: 'Free shipping on orders over $500 with quick delivery'
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: 'Secure Payment',
      description: '100% secure transactions with encrypted payment processing'
    },
    {
      icon: <HeadphonesIcon className="w-8 h-8" />,
      title: '24/7 Support',
      description: 'Our customer service team is always here to help'
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: 'Quality Products',
      description: 'All products are verified and come with warranty'
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: 'Trusted by Thousands',
      description: 'Join our community of satisfied customers'
    }
  ]

  const stats = [
    { value: '50K+', label: 'Happy Customers' },
    { value: '10K+', label: 'Products' },
    { value: '100+', label: 'Brands' },
    { value: '99%', label: 'Satisfaction Rate' }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="bg-black text-white py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-6xl font-bold mb-6">About <span className="text-accent-yellow">ApexMart</span></h1>
              <p className="text-xl text-gray-300 leading-relaxed">
                Your trusted online shopping destination for quality products at great prices. 
                We're revolutionizing e-commerce with exceptional service and unbeatable selection.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <img src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=300&h=300&fit=crop" alt="Store" className="rounded-lg w-full h-48 object-cover" />
              <img src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=300&h=300&fit=crop" alt="Shopping" className="rounded-lg w-full h-48 object-cover mt-8" />
            </div>
          </div>
        </div>
      </div>

      {/* Mission Section */}
      <div className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <img src="https://images.unsplash.com/photo-1556742111-a301076d9d18?w=600&h=400&fit=crop" alt="Our Mission" className="rounded-2xl w-full h-96 object-cover shadow-2xl" />
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="text-4xl font-bold text-black mb-6">Our <span className="text-accent-blue">Mission</span></h2>
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                At ApexMart, we're committed to providing an exceptional online shopping experience. 
                We believe that shopping should be easy, enjoyable, and accessible to everyone.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                Founded with the vision of making online shopping simple and reliable, we've grown 
                into a trusted marketplace serving thousands of customers worldwide. We carefully 
                curate our product selection, partner with reputable brands, and ensure every 
                transaction is secure and seamless.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-black text-white py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center p-6 rounded-2xl bg-white/10 hover:bg-white hover:text-black transition-all hover:-translate-y-2 group">
                <div className="text-5xl font-bold text-accent-yellow group-hover:text-black mb-2">{stat.value}</div>
                <div className="text-gray-300 group-hover:text-gray-700">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="container mx-auto px-4 py-20">
        <h2 className="text-4xl font-bold text-black mb-12 text-center">Why Choose <span className="text-accent-red">Us</span></h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div key={index} className="p-8 rounded-2xl bg-white shadow-lg hover:shadow-xl transition-all hover:-translate-y-2 group text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-accent-blue to-accent-yellow rounded-full flex items-center justify-center mx-auto mb-4">
                <div className="text-white">
                  {feature.icon}
                </div>
              </div>
              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Values Section */}
      <div className="bg-gray-50 py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-black mb-12 text-center">Our <span className="text-accent-emerald">Values</span></h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <div className="bg-white p-8 rounded-2xl shadow-lg text-center hover:shadow-xl hover:-translate-y-2 transition-all">
              <div className="w-16 h-16 bg-gradient-to-br from-accent-red to-accent-yellow rounded-full mx-auto mb-4 flex items-center justify-center text-white text-2xl font-bold">1</div>
              <h3 className="text-2xl font-bold text-black mb-4">Customer First</h3>
              <p className="text-gray-700">
                Your satisfaction is our top priority. We go above and beyond to ensure 
                you have the best shopping experience.
              </p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-lg text-center hover:shadow-xl hover:-translate-y-2 transition-all">
              <div className="w-16 h-16 bg-gradient-to-br from-accent-blue to-accent-emerald rounded-full mx-auto mb-4 flex items-center justify-center text-white text-2xl font-bold">2</div>
              <h3 className="text-2xl font-bold text-black mb-4">Quality Assurance</h3>
              <p className="text-gray-700">
                We partner only with trusted brands and verify every product to ensure 
                you receive the best quality.
              </p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-lg text-center hover:shadow-xl hover:-translate-y-2 transition-all">
              <div className="w-16 h-16 bg-gradient-to-br from-accent-yellow to-accent-red rounded-full mx-auto mb-4 flex items-center justify-center text-white text-2xl font-bold">3</div>
              <h3 className="text-2xl font-bold text-black mb-4">Innovation</h3>
              <p className="text-gray-700">
                We continuously improve our platform with the latest technology to make 
                your shopping experience better.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-black text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Start <span className="text-accent-yellow">Shopping?</span></h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Join thousands of satisfied customers and discover amazing products at great prices.
          </p>
          <a href="/products" className="inline-block bg-white text-black px-10 py-4 text-lg font-bold rounded-xl hover:bg-gray-200 transition-colors shadow-lg hover:shadow-xl">
            Browse Products →
          </a>
        </div>
      </div>
    </div>
  )
}

export default About
