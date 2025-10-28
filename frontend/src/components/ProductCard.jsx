import { Link, useNavigate } from 'react-router-dom'
import { Star, Heart, ShoppingCart } from 'lucide-react'
import { useWishlist } from '../context/WishlistContext'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import { toast } from 'sonner'

const ProductCard = ({ product }) => {
  const navigate = useNavigate()
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist()
  const { addToCart } = useCart()
  const { isAuthenticated } = useAuth()
  
  const inWishlist = isInWishlist(product._id)

  const handleWishlistClick = (e) => {
    e.preventDefault()
    e.stopPropagation()
    
    // Check if user is authenticated
    if (!isAuthenticated) {
      toast.error('Please login to add items to wishlist')
      navigate('/login', { state: { from: window.location.pathname } })
      return
    }
    
    if (inWishlist) {
      removeFromWishlist(product._id)
    } else {
      addToWishlist(product)
    }
  }

  const handleAddToCart = (e) => {
    e.preventDefault()
    e.stopPropagation()
    
    // Check if user is authenticated
    if (!isAuthenticated) {
      toast.error('Please login to add items to cart')
      navigate('/login', { state: { from: window.location.pathname } })
      return
    }
    
    addToCart(product, 1)
  }

  const effectivePrice = product.discountPrice && product.discountPrice < product.price 
    ? product.discountPrice 
    : product.price

  return (
    <div className="group relative">
      <Link to={`/products/${product._id}`} className="block">
        <div className="card hover:shadow-lg transition-shadow duration-300 overflow-hidden">
          {/* Image */}
          <div className="aspect-square bg-gray-200 flex items-center justify-center relative overflow-hidden">
            <img
              src={product.images?.[0]?.url || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop'}
              alt={product.name}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop';
              }}
            />
            
            {/* Discount Badge */}
            {product.discountPrice && product.discountPrice < product.price && (
              <div className="absolute top-3 left-3 bg-red-600 text-white px-2 py-1 rounded text-xs font-semibold">
                {Math.round(((product.price - product.discountPrice) / product.price) * 100)}% OFF
              </div>
            )}

            {/* Wishlist Button */}
            <button
              onClick={handleWishlistClick}
              className={`absolute top-3 right-3 p-2 rounded-full shadow-md transition-all duration-200 ${
                inWishlist 
                  ? 'bg-red-500 text-white' 
                  : 'bg-white text-gray-600 hover:bg-red-50 hover:text-red-500'
              }`}
              title={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
            >
              <Heart className={`w-5 h-5 ${inWishlist ? 'fill-current' : ''}`} />
            </button>

            {/* Quick Add to Cart - Shows on Hover */}
            <button
              onClick={handleAddToCart}
              className="absolute bottom-3 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 btn btn-primary btn-sm whitespace-nowrap"
            >
              <ShoppingCart className="w-4 h-4 mr-1" />
              Add to Cart
            </button>
          </div>

          {/* Product Info */}
          <div className="p-4">
            <h3 className="font-semibold text-gray-900 group-hover:text-primary-600 transition-colors line-clamp-2 mb-2">
              {product.name}
            </h3>

            {/* Rating */}
            <div className="flex items-center mb-2">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < Math.floor(product.ratings || 0)
                        ? 'text-yellow-400 fill-current'
                        : 'text-gray-300'
                    }`}
                  />
                ))}
              </div>
              <span className="text-sm text-gray-600 ml-2">
                ({product.numOfReviews || 0})
              </span>
            </div>

            {/* Price */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                {product.discountPrice && product.discountPrice < product.price ? (
                  <>
                    <span className="text-lg font-bold text-primary-600">
                      ${product.discountPrice}
                    </span>
                    <span className="text-sm text-gray-500 line-through">
                      ${product.price}
                    </span>
                  </>
                ) : (
                  <span className="text-lg font-bold text-primary-600">
                    ${product.price}
                  </span>
                )}
              </div>

              {/* Stock Status */}
              {product.stock > 0 ? (
                <span className="text-xs text-green-600 font-medium">In Stock</span>
              ) : (
                <span className="text-xs text-red-600 font-medium">Out of Stock</span>
              )}
            </div>
          </div>
        </div>
      </Link>
    </div>
  )
}

export default ProductCard
