import { Link } from 'react-router-dom'
import { ArrowRight, ShoppingBag, Truck, Shield, Star } from 'lucide-react'
import { useState, useEffect } from 'react'
import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true)
        // Fetch featured products
        const productsRes = await axios.get(`${API_URL}/products?featured=true&limit=4`)
        setFeaturedProducts(productsRes.data.products || [])

        // Fetch categories
        const categoriesRes = await axios.get(`${API_URL}/categories`)
        setCategories(categoriesRes.data.categories || [])
      } catch (error) {
        console.error('Error fetching data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-black text-white py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                Discover Amazing Products at{' '}
                <span className="text-accent-yellow">Unbeatable Prices</span>
              </h1>
              <p className="text-xl text-gray-300 leading-relaxed">
                Shop from thousands of products across multiple categories.
                Fast delivery, secure payments, and exceptional customer service.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/products"
                  className="btn bg-white text-black hover:bg-gray-200 px-8 py-3 text-lg font-bold"
                >
                  Shop Now
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
                <Link
                  to="/about"
                  className="btn border-2 border-white text-white hover:bg-white hover:text-black px-8 py-3 text-lg font-bold"
                >
                  Learn More
                </Link>
              </div>
            </div>
            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <div className="aspect-square bg-white rounded-lg overflow-hidden">
                  <img 
                    src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop" 
                    alt="Product 1"
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="aspect-square bg-white rounded-lg overflow-hidden">
                  <img 
                    src="https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=400&fit=crop" 
                    alt="Product 2"
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="aspect-square bg-white rounded-lg overflow-hidden">
                  <img 
                    src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop" 
                    alt="Product 3"
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="aspect-square bg-white rounded-lg overflow-hidden">
                  <img 
                    src="https://images.unsplash.com/photo-1560343090-f0409e92791a?w=400&h=400&fit=crop" 
                    alt="Product 4"
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center space-y-4 p-6 rounded-2xl bg-white shadow-lg hover:shadow-xl hover:-translate-y-2 transition-all group">
              <div className="w-16 h-16 bg-gradient-to-br from-accent-blue to-accent-yellow rounded-full flex items-center justify-center mx-auto">
                <Truck className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold">Free Shipping</h3>
              <p className="text-gray-600">Free delivery on orders over $500</p>
            </div>
            <div className="text-center space-y-4 p-6 rounded-2xl bg-white shadow-lg hover:shadow-xl hover:-translate-y-2 transition-all group">
              <div className="w-16 h-16 bg-gradient-to-br from-accent-emerald to-accent-blue rounded-full flex items-center justify-center mx-auto">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold">Secure Payment</h3>
              <p className="text-gray-600">100% secure payment processing</p>
            </div>
            <div className="text-center space-y-4 p-6 rounded-2xl bg-white shadow-lg hover:shadow-xl hover:-translate-y-2 transition-all group">
              <div className="w-16 h-16 bg-gradient-to-br from-accent-yellow to-accent-red rounded-full flex items-center justify-center mx-auto">
                <Star className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold">Quality Products</h3>
              <p className="text-gray-600">Carefully selected premium products</p>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-black mb-4">Shop by Category</h2>
            <p className="text-gray-700 max-w-2xl mx-auto">
              Explore our wide range of product categories to find exactly what you're looking for
            </p>
          </div>

          {loading ? (
            <div className="text-center py-8">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-black"></div>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {categories.slice(0, 4).map((category) => (
              <Link
                key={category.name}
                to={`/products?category=${encodeURIComponent(category.name)}`}
                className="group"
              >
                <div className="rounded-2xl bg-white shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden">
                  <div className="aspect-square bg-white flex items-center justify-center overflow-hidden">
                    {category.image?.url ? (
                      <img
                        src={category.image.url}
                        alt={category.name}
                        className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=300&h=300&fit=crop';
                        }}
                      />
                    ) : (
                      <div className="w-full h-full bg-black flex items-center justify-center">
                        <span className="text-white text-4xl font-bold">{category.name.charAt(0)}</span>
                      </div>
                    )}
                  </div>
                  <div className="p-6 text-center border-t">
                    <h3 className="font-bold text-black">
                      {category.name}
                    </h3>
                    <p className="text-sm text-gray-600">{category.productCount || 0} products</p>
                  </div>
                </div>
              </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-black mb-4">Featured Products</h2>
            <p className="text-gray-700 max-w-2xl mx-auto">
              Check out our handpicked selection of premium products
            </p>
          </div>

          {loading ? (
            <div className="text-center py-8">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-black"></div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredProducts.map((product, index) => (
                <Link key={`${product._id}-${index}`} to={`/products/${product._id}`} className="group">
                  <div className="rounded-2xl bg-white shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden">
                    <div className="aspect-square bg-white flex items-center justify-center relative overflow-hidden">
                      <img
                        src={product.images?.[0]?.url || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop'}
                        alt={product.name}
                        className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop';
                        }}
                      />
                      {product.discountPrice && product.discountPrice < product.price && (
                        <div className="absolute top-3 left-3 bg-accent-red text-white px-2 py-1 text-xs font-bold">
                          {Math.round(((product.price - product.discountPrice) / product.price) * 100)}% OFF
                        </div>
                      )}
                    </div>
                    <div className="p-4 border-t">
                      <h3 className="font-bold text-black line-clamp-2">
                        {product.name}
                      </h3>
                      <div className="flex items-center mt-2 mb-3">
                        <div className="flex items-center">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`w-4 h-4 ${
                                i < Math.floor(product.ratings || 0)
                                  ? 'text-accent-yellow fill-current'
                                  : 'text-gray-300'
                              }`}
                            />
                          ))}
                        </div>
                        <span className="text-sm text-gray-600 ml-2">
                          ({product.numOfReviews || 0})
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          {product.discountPrice && product.discountPrice < product.price ? (
                            <>
                              <span className="text-lg font-bold text-black">
                                ${product.discountPrice}
                              </span>
                              <span className="text-sm text-gray-500 line-through">
                                ${product.price}
                              </span>
                            </>
                          ) : (
                            <span className="text-lg font-bold text-black">
                              ${product.price}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}

          <div className="text-center mt-8">
            <Link
              to="/products"
              className="btn btn-primary px-8 py-3"
            >
              View All Products
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-16 bg-black text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Stay Updated</h2>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
            Subscribe to our newsletter and be the first to know about new products,
            exclusive deals, and special offers.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-xl text-black focus:outline-none focus:ring-2 focus:ring-accent-yellow"
            />
            <button className="btn bg-white text-black hover:bg-gray-200 px-8 py-3 font-bold rounded-xl">
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
