import { useState } from 'react'
import { Mail, Phone, MapPin, Send, CheckCircle, MessageCircle, Clock } from 'lucide-react'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    // Simulate API call
    setTimeout(() => {
      setSubmitted(true)
      setLoading(false)
      setFormData({ name: '', email: '', subject: '', message: '' })
      
      // Reset success message after 5 seconds
      setTimeout(() => setSubmitted(false), 5000)
    }, 1000)
  }

  const contactInfo = [
    {
      icon: <Mail className="w-6 h-6" />,
      title: 'Email',
      content: 'support@apexmart.com',
      link: 'mailto:support@apexmart.com'
    },
    {
      icon: <Phone className="w-6 h-6" />,
      title: 'Phone',
      content: '+1 (555) 123-4567',
      link: 'tel:+15551234567'
    },
    {
      icon: <MapPin className="w-6 h-6" />,
      title: 'Address',
      content: '123 E-Commerce St, Digital City, DC 12345',
      link: null
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-black to-gray-900 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <div className="inline-block p-4 bg-white/10 rounded-full mb-6">
            <MessageCircle className="w-12 h-12 text-accent-yellow" />
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Let's <span className="text-accent-yellow">Connect</span></h1>
          <p className="text-xl max-w-2xl mx-auto text-gray-300">
            Have questions? We're here to help! Reach out and our team will get back to you within 24 hours.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {contactInfo.map((info, index) => (
            <div key={index} className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 text-center group hover:-translate-y-2">
              <div className="w-16 h-16 bg-gradient-to-br from-accent-blue to-accent-yellow rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <div className="text-white">
                  {info.icon}
                </div>
              </div>
              <h3 className="text-xl font-bold mb-3 text-black">{info.title}</h3>
              {info.link ? (
                <a href={info.link} className="text-gray-600 hover:text-accent-blue transition-colors font-medium">
                  {info.content}
                </a>
              ) : (
                <p className="text-gray-600">{info.content}</p>
              )}
            </div>
          ))}
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Contact Info Sidebar */}
            <div className="lg:col-span-1 space-y-6">
              <div className="bg-gradient-to-br from-black to-gray-900 text-white p-8 rounded-2xl">
                <h3 className="text-2xl font-bold mb-6">Contact <span className="text-accent-yellow">Info</span></h3>
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Clock className="w-5 h-5 text-accent-yellow" />
                    </div>
                    <div>
                      <h4 className="font-bold mb-1">Business Hours</h4>
                      <p className="text-sm text-gray-300">Mon-Fri: 9AM - 6PM</p>
                      <p className="text-sm text-gray-300">Sat-Sun: 10AM - 4PM</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <MessageCircle className="w-5 h-5 text-accent-yellow" />
                    </div>
                    <div>
                      <h4 className="font-bold mb-1">Response Time</h4>
                      <p className="text-sm text-gray-300">We typically respond within 24 hours</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="bg-white p-6 rounded-2xl shadow-lg">
                <h4 className="font-bold text-black mb-4">Follow Us</h4>
                <div className="flex space-x-4">
                  <a href="#" className="w-10 h-10 bg-black rounded-lg flex items-center justify-center hover:bg-accent-blue transition-colors">
                    <span className="text-white text-sm font-bold">f</span>
                  </a>
                  <a href="#" className="w-10 h-10 bg-black rounded-lg flex items-center justify-center hover:bg-accent-blue transition-colors">
                    <span className="text-white text-sm font-bold">t</span>
                  </a>
                  <a href="#" className="w-10 h-10 bg-black rounded-lg flex items-center justify-center hover:bg-accent-red transition-colors">
                    <span className="text-white text-sm font-bold">i</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <div className="bg-white p-8 md:p-10 rounded-2xl shadow-lg">
                <h2 className="text-3xl font-bold text-black mb-2">Send us a <span className="text-accent-blue">Message</span></h2>
                <p className="text-gray-600 mb-8">Fill out the form below and we'll get back to you soon</p>

                {submitted && (
                  <div className="bg-gradient-to-r from-accent-emerald to-green-500 text-white px-6 py-4 rounded-xl flex items-center mb-6 shadow-lg">
                    <CheckCircle className="w-6 h-6 mr-3" />
                    <span className="font-bold">Thank you! Your message has been sent successfully.</span>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-bold text-black mb-2">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:ring-2 focus:ring-accent-blue focus:border-accent-blue transition-all"
                        placeholder="John Doe"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-bold text-black mb-2">
                        Your Email *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:ring-2 focus:ring-accent-blue focus:border-accent-blue transition-all"
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-sm font-bold text-black mb-2">
                      Subject *
                    </label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      required
                      value={formData.subject}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:ring-2 focus:ring-accent-blue focus:border-accent-blue transition-all"
                      placeholder="How can we help you?"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-bold text-black mb-2">
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      value={formData.message}
                      onChange={handleChange}
                      rows="6"
                      className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:ring-2 focus:ring-accent-blue focus:border-accent-blue transition-all"
                      placeholder="Tell us more about your inquiry..."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-gradient-to-r from-black to-gray-900 text-white px-8 py-4 text-lg font-bold rounded-xl hover:from-gray-900 hover:to-black disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg hover:shadow-xl flex items-center justify-center"
                  >
                    {loading ? (
                      <>
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5 mr-2" />
                        Send Message
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mt-20 max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-black mb-4">Frequently Asked <span className="text-accent-blue">Questions</span></h2>
            <p className="text-gray-600">Quick answers to common questions</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all hover:-translate-y-1">
              <div className="w-12 h-12 bg-gradient-to-br from-accent-blue to-accent-yellow rounded-full flex items-center justify-center mb-4">
                <span className="text-white font-bold text-xl">?</span>
              </div>
              <h3 className="text-xl font-bold text-black mb-3">What are your shipping options?</h3>
              <p className="text-gray-700">
                We offer free standard shipping on orders over $500. Express shipping is available for an additional fee.
              </p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all hover:-translate-y-1">
              <div className="w-12 h-12 bg-gradient-to-br from-accent-red to-accent-yellow rounded-full flex items-center justify-center mb-4">
                <span className="text-white font-bold text-xl">?</span>
              </div>
              <h3 className="text-xl font-bold text-black mb-3">What is your return policy?</h3>
              <p className="text-gray-700">
                We accept returns within 30 days of purchase. Items must be unused and in original packaging.
              </p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all hover:-translate-y-1">
              <div className="w-12 h-12 bg-gradient-to-br from-accent-emerald to-accent-blue rounded-full flex items-center justify-center mb-4">
                <span className="text-white font-bold text-xl">?</span>
              </div>
              <h3 className="text-xl font-bold text-black mb-3">How can I track my order?</h3>
              <p className="text-gray-700">
                Once your order ships, you'll receive a tracking number via email. You can also track orders in your account dashboard.
              </p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all hover:-translate-y-1">
              <div className="w-12 h-12 bg-gradient-to-br from-accent-yellow to-accent-red rounded-full flex items-center justify-center mb-4">
                <span className="text-white font-bold text-xl">?</span>
              </div>
              <h3 className="text-xl font-bold text-black mb-3">Do you offer international shipping?</h3>
              <p className="text-gray-700">
                Yes, we ship to most countries worldwide. Shipping costs and delivery times vary by location.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Contact
