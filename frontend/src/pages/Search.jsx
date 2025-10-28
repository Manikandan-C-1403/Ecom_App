import { useState, useEffect } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Search as SearchIcon, Star, X } from 'lucide-react'
import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

const Search = () => {
  const [searchParams, setSearchParams] = useSearchParams()
  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '')
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(false)
  const [filters, setFilters] = useState({
    category: searchParams.get('category') || '',
    minPrice: searchParams.get('minPrice') || '',
    maxPrice: searchParams.get('maxPrice') || '',
    sortBy: searchParams.get('sortBy') || 'relevance'
  })

  useEffect(() => {
    const query = searchParams.get('q')
    if (query) {
      setSearchQuery(query)
      // Trigger search after state is set
      setTimeout(() => {
        const params = new URLSearchParams()
        params.append('search', query.trim())
        
        if (filters.minPrice) params.append('minPrice', filters.minPrice)
        if (filters.maxPrice) params.append('maxPrice', filters.maxPrice)
        if (filters.sortBy && filters.sortBy !== 'relevance') {
          if (filters.sortBy === 'price-low') params.append('sort', 'price')
          else if (filters.sortBy === 'price-high') params.append('sort', '-price')
          else if (filters.sortBy === 'rating') params.append('sort', '-ratings')
          else if (filters.sortBy === 'newest') params.append('sort', '-createdAt')
        }
        
        setLoading(true)
        axios.get(`${API_URL}/products?${params.toString()}`)
          .then(response => setProducts(response.data.products || []))
          .catch(error => {
            console.error('Search error:', error)
            setProducts([])
          })
          .finally(() => setLoading(false))
      }, 100)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    if (searchQuery && searchQuery.trim()) {
      const timer = setTimeout(() => {
        searchProducts()
      }, 500)
      return () => clearTimeout(timer)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters])

  const searchProducts = async () => {
    if (!searchQuery || !searchQuery.trim()) {
      setProducts([])
      return
    }

    try {
      setLoading(true)
      const params = new URLSearchParams()
      params.append('search', searchQuery.trim())
      
      if (filters.minPrice) params.append('minPrice', filters.minPrice)
      if (filters.maxPrice) params.append('maxPrice', filters.maxPrice)
      if (filters.sortBy && filters.sortBy !== 'relevance') {
        if (filters.sortBy === 'price-low') params.append('sort', 'price')
        else if (filters.sortBy === 'price-high') params.append('sort', '-price')
        else if (filters.sortBy === 'rating') params.append('sort', '-ratings')
        else if (filters.sortBy === 'newest') params.append('sort', '-createdAt')
      }
      
      const response = await axios.get(`${API_URL}/products?${params.toString()}`)
      setProducts(response.data.products || [])
    } catch (error) {
      console.error('Search error:', error)
      setProducts([])
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery && searchQuery.trim()) {
      const params = { q: searchQuery.trim() }
      if (filters.minPrice) params.minPrice = filters.minPrice
      if (filters.maxPrice) params.maxPrice = filters.maxPrice
      if (filters.sortBy !== 'relevance') params.sortBy = filters.sortBy
      setSearchParams(params)
      searchProducts()
    }
  }

  const clearSearch = () => {
    setSearchQuery('')
    setProducts([])
    setFilters({
      category: '',
      minPrice: '',
      maxPrice: '',
      sortBy: 'relevance'
    })
    setSearchParams({})
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Search Section */}
      <div className="bg-black text-white py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-6 text-center">
            Search <span className="text-accent-yellow">Products</span>
          </h1>
          
          {/* Search Bar */}
          <form onSubmit={handleSearch} className="max-w-3xl mx-auto">
            <div className="relative">
              <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-6 h-6 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search for products, brands, categories..."
                className="w-full pl-14 pr-12 py-4 rounded-lg text-black text-lg focus:ring-2 focus:ring-accent-yellow focus:outline-none"
                autoFocus
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={clearSearch}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-black"
                >
                  <X className="w-6 h-6" />
                </button>
              )}
            </div>
            <button
              type="submit"
              className="w-full mt-4 bg-white text-black py-3 rounded-lg font-bold hover:bg-gray-200 transition-colors"
            >
              Search
            </button>
          </form>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <h3 className="text-xl font-bold mb-6">Filters</h3>
              
              {/* Sort By */}
              <div className="mb-6">
                <label className="block text-sm font-bold mb-2">Sort By</label>
                <select
                  value={filters.sortBy}
                  onChange={(e) => setFilters({ ...filters, sortBy: e.target.value })}
                  className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-black focus:outline-none"
                >
                  <option value="relevance">Relevance</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                  <option value="newest">Newest First</option>
                </select>
              </div>

              {/* Price Range */}
              <div className="mb-6">
                <label className="block text-sm font-bold mb-2">Price Range</label>
                <div className="flex items-center space-x-2">
                  <input
                    type="number"
                    placeholder="Min"
                    value={filters.minPrice}
                    onChange={(e) => setFilters({ ...filters, minPrice: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-black focus:outline-none"
                  />
                  <span>-</span>
                  <input
                    type="number"
                    placeholder="Max"
                    value={filters.maxPrice}
                    onChange={(e) => setFilters({ ...filters, maxPrice: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-black focus:outline-none"
                  />
                </div>
              </div>

              {/* Clear Filters */}
              <button
                onClick={clearSearch}
                className="w-full py-2 border border-black rounded-lg hover:bg-black hover:text-white transition-colors"
              >
                Clear All Filters
              </button>
            </div>
          </div>

          {/* Results */}
          <div className="lg:col-span-3">
            {/* Results Header */}
            {searchQuery && (
              <div className="mb-6">
                <h2 className="text-2xl font-bold">
                  {loading ? 'Searching...' : `Results for "${searchQuery}"`}
                </h2>
                {!loading && products.length > 0 && (
                  <p className="text-gray-600 mt-2">{products.length} products found</p>
                )}
              </div>
            )}

            {/* Loading State */}
            {loading && (
              <div className="text-center py-16">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-black mx-auto"></div>
                <p className="mt-4 text-gray-600">Searching products...</p>
              </div>
            )}

            {/* No Results */}
            {!loading && searchQuery && products.length === 0 && (
              <div className="text-center py-16 bg-white rounded-lg">
                <SearchIcon className="w-24 h-24 text-gray-300 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-gray-900 mb-2">No products found</h3>
                <p className="text-gray-600 mb-6">
                  Try adjusting your search or filters to find what you're looking for
                </p>
                <button
                  onClick={clearSearch}
                  className="px-6 py-3 bg-black text-white rounded-lg hover:bg-gray-800 transition-colors"
                >
                  Clear Search
                </button>
              </div>
            )}

            {/* Empty State */}
            {!loading && !searchQuery && (
              <div className="text-center py-16 bg-white rounded-lg">
                <SearchIcon className="w-24 h-24 text-gray-300 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Start Searching</h3>
                <p className="text-gray-600">
                  Enter a search term above to find products
                </p>
              </div>
            )}

            {/* Products Grid */}
            {!loading && products.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {products.map((product) => (
                  <Link
                    key={product._id}
                    to={`/products/${product._id}`}
                    className="group bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300"
                  >
                    <div className="aspect-square bg-gray-100 flex items-center justify-center relative overflow-hidden">
                      <img
                        src={product.images?.[0]?.url || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop'}
                        alt={product.name}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop';
                        }}
                      />
                      {product.discountPrice && product.discountPrice < product.price && (
                        <div className="absolute top-3 left-3 bg-accent-red text-white px-3 py-1 rounded-full text-xs font-bold">
                          {Math.round(((product.price - product.discountPrice) / product.price) * 100)}% OFF
                        </div>
                      )}
                    </div>
                    <div className="p-4">
                      <h3 className="font-bold text-black line-clamp-2 mb-2">
                        {product.name}
                      </h3>
                      <div className="flex items-center mb-2">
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
                      <div className="flex items-center space-x-2">
                        {product.discountPrice && product.discountPrice < product.price ? (
                          <>
                            <span className="text-xl font-bold text-black">
                              ${product.discountPrice}
                            </span>
                            <span className="text-sm text-gray-500 line-through">
                              ${product.price}
                            </span>
                          </>
                        ) : (
                          <span className="text-xl font-bold text-black">
                            ${product.price}
                          </span>
                        )}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Search
