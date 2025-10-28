import { createContext, useContext, useReducer, useEffect } from 'react'
import * as userService from '../services/user.service'
import { useAuth } from './AuthContext'
import { toast } from 'sonner'

const WishlistContext = createContext()

const initialState = {
  items: [],
  loading: false,
  error: null
}

const wishlistReducer = (state, action) => {
  switch (action.type) {
    case 'WISHLIST_START':
      return {
        ...state,
        loading: true,
        error: null
      }
    case 'WISHLIST_SUCCESS':
      return {
        ...state,
        loading: false,
        error: null
      }
    case 'WISHLIST_FAILURE':
      return {
        ...state,
        loading: false,
        error: action.payload
      }
    case 'SET_WISHLIST':
      return {
        ...state,
        items: action.payload,
        loading: false,
        error: null
      }
    case 'ADD_TO_WISHLIST':
      return {
        ...state,
        items: [...state.items, action.payload]
      }
    case 'REMOVE_FROM_WISHLIST':
      return {
        ...state,
        items: state.items.filter(item => item._id !== action.payload)
      }
    case 'CLEAR_WISHLIST':
      return {
        ...state,
        items: []
      }
    case 'CLEAR_ERROR':
      return {
        ...state,
        error: null
      }
    default:
      return state
  }
}

export const WishlistProvider = ({ children }) => {
  const [state, dispatch] = useReducer(wishlistReducer, initialState)
  const { user, isAuthenticated } = useAuth()

  // Load wishlist when user is authenticated
  useEffect(() => {
    const loadWishlist = async () => {
      if (isAuthenticated && user) {
        try {
          dispatch({ type: 'WISHLIST_START' })
          const response = await userService.getWishlist()
          dispatch({
            type: 'SET_WISHLIST',
            payload: response.data.wishlist
          })
        } catch (error) {
          dispatch({
            type: 'SET_WISHLIST',
            payload: []
          })
        }
      } else {
        // Load from localStorage for guest users
        const guestWishlist = JSON.parse(localStorage.getItem('guestWishlist') || '[]')
        dispatch({
          type: 'SET_WISHLIST',
          payload: guestWishlist
        })
      }
    }

    loadWishlist()
  }, [isAuthenticated, user])

  // Save guest wishlist to localStorage
  useEffect(() => {
    if (!isAuthenticated) {
      localStorage.setItem('guestWishlist', JSON.stringify(state.items))
    }
  }, [state.items, isAuthenticated])

  // Add item to wishlist
  const addToWishlist = async (product) => {
    try {
      dispatch({ type: 'WISHLIST_START' })

      // Check if item already exists
      const itemExists = state.items.some(item => item._id === product._id)
      if (itemExists) {
        toast.info('Item is already in your wishlist')
        dispatch({ type: 'WISHLIST_SUCCESS' })
        return { success: true }
      }

      if (isAuthenticated) {
        await userService.addToWishlist(product._id)
        dispatch({
          type: 'ADD_TO_WISHLIST',
          payload: product
        })
      } else {
        // Add to local state for guest users
        dispatch({
          type: 'ADD_TO_WISHLIST',
          payload: product
        })
      }

      dispatch({ type: 'WISHLIST_SUCCESS' })
      toast.success(`${product.name} added to wishlist!`)
      return { success: true }
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to add item to wishlist'
      dispatch({
        type: 'WISHLIST_FAILURE',
        payload: message
      })
      toast.error(message)
      return { success: false, error: message }
    }
  }

  // Remove item from wishlist
  const removeFromWishlist = async (productId) => {
    try {
      dispatch({ type: 'WISHLIST_START' })

      if (isAuthenticated) {
        await userService.removeFromWishlist(productId)
      }

      dispatch({
        type: 'REMOVE_FROM_WISHLIST',
        payload: productId
      })

      dispatch({ type: 'WISHLIST_SUCCESS' })
      toast.success('Item removed from wishlist')
      return { success: true }
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to remove item from wishlist'
      dispatch({
        type: 'WISHLIST_FAILURE',
        payload: message
      })
      toast.error(message)
      return { success: false, error: message }
    }
  }

  // Clear wishlist
  const clearWishlist = async () => {
    try {
      dispatch({ type: 'WISHLIST_START' })

      if (isAuthenticated) {
        // Clear wishlist on server (would need API endpoint)
        // For now, remove items one by one
        for (const item of state.items) {
          await userService.removeFromWishlist(item._id)
        }
      } else {
        localStorage.removeItem('guestWishlist')
      }

      dispatch({ type: 'CLEAR_WISHLIST' })
      dispatch({ type: 'WISHLIST_SUCCESS' })
      toast.success('Wishlist cleared')
      return { success: true }
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to clear wishlist'
      dispatch({
        type: 'WISHLIST_FAILURE',
        payload: message
      })
      toast.error(message)
      return { success: false, error: message }
    }
  }

  // Check if item is in wishlist
  const isInWishlist = (productId) => {
    return state.items.some(item => item._id === productId)
  }

  // Toggle wishlist item
  const toggleWishlist = async (product) => {
    if (isInWishlist(product._id)) {
      return await removeFromWishlist(product._id)
    } else {
      return await addToWishlist(product)
    }
  }

  // Clear error
  const clearError = () => {
    dispatch({ type: 'CLEAR_ERROR' })
  }

  const value = {
    ...state,
    addToWishlist,
    removeFromWishlist,
    clearWishlist,
    isInWishlist,
    toggleWishlist,
    clearError
  }

  return (
    <WishlistContext.Provider value={value}>
      {children}
    </WishlistContext.Provider>
  )
}

export const useWishlist = () => {
  const context = useContext(WishlistContext)
  if (!context) {
    throw new Error('useWishlist must be used within a WishlistProvider')
  }
  return context
}
