import { createContext, useContext, useReducer, useEffect } from 'react'
import * as cartService from '../services/cart.service'
import { useAuth } from './AuthContext'
import { toast } from 'sonner'

const CartContext = createContext()

const initialState = {
  items: [],
  totalItems: 0,
  totalPrice: 0,
  loading: false,
  error: null
}

const cartReducer = (state, action) => {
  switch (action.type) {
    case 'CART_START':
      return {
        ...state,
        loading: true,
        error: null
      }
    case 'CART_SUCCESS':
      return {
        ...state,
        loading: false,
        error: null
      }
    case 'CART_FAILURE':
      return {
        ...state,
        loading: false,
        error: action.payload
      }
    case 'SET_CART':
      return {
        ...state,
        items: action.payload.items || [],
        totalItems: action.payload.totalItems || 0,
        totalPrice: action.payload.totalPrice || 0,
        loading: false,
        error: null
      }
    case 'ADD_TO_CART':
      const existingItemIndex = state.items.findIndex(
        item => item.product._id === action.payload.product._id
      )
      
      let updatedItems
      if (existingItemIndex > -1) {
        updatedItems = state.items.map((item, index) =>
          index === existingItemIndex
            ? { ...item, quantity: item.quantity + action.payload.quantity }
            : item
        )
      } else {
        updatedItems = [...state.items, action.payload]
      }
      
      const newTotalItems = updatedItems.reduce((total, item) => total + item.quantity, 0)
      const newTotalPrice = updatedItems.reduce((total, item) => total + (item.price * item.quantity), 0)
      
      return {
        ...state,
        items: updatedItems,
        totalItems: newTotalItems,
        totalPrice: newTotalPrice
      }
    case 'UPDATE_CART_ITEM':
      const updatedCartItems = state.items.map(item =>
        item.product._id === action.payload.productId
          ? { ...item, quantity: action.payload.quantity }
          : item
      ).filter(item => item.quantity > 0)
      
      const updatedTotalItems = updatedCartItems.reduce((total, item) => total + item.quantity, 0)
      const updatedTotalPrice = updatedCartItems.reduce((total, item) => total + (item.price * item.quantity), 0)
      
      return {
        ...state,
        items: updatedCartItems,
        totalItems: updatedTotalItems,
        totalPrice: updatedTotalPrice
      }
    case 'REMOVE_FROM_CART':
      const filteredItems = state.items.filter(
        item => item.product._id !== action.payload
      )
      
      const filteredTotalItems = filteredItems.reduce((total, item) => total + item.quantity, 0)
      const filteredTotalPrice = filteredItems.reduce((total, item) => total + (item.price * item.quantity), 0)
      
      return {
        ...state,
        items: filteredItems,
        totalItems: filteredTotalItems,
        totalPrice: filteredTotalPrice
      }
    case 'CLEAR_CART':
      return {
        ...state,
        items: [],
        totalItems: 0,
        totalPrice: 0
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

export const CartProvider = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, initialState)
  const { user, isAuthenticated } = useAuth()

  // Load cart from localStorage for guest users or fetch from API for authenticated users
  useEffect(() => {
    const loadCart = async () => {
      if (isAuthenticated && user) {
        try {
          dispatch({ type: 'CART_START' })
          const response = await cartService.getCart()
          dispatch({
            type: 'SET_CART',
            payload: response.data.cart
          })
        } catch (error) {
          // If cart doesn't exist, create empty cart
          dispatch({
            type: 'SET_CART',
            payload: { items: [], totalItems: 0, totalPrice: 0 }
          })
        }
      } else {
        // Load from localStorage for guest users
        const guestCart = JSON.parse(localStorage.getItem('guestCart') || '{"items":[],"totalItems":0,"totalPrice":0}')
        dispatch({
          type: 'SET_CART',
          payload: guestCart
        })
      }
    }

    loadCart()
  }, [isAuthenticated, user])

  // Save guest cart to localStorage
  useEffect(() => {
    if (!isAuthenticated) {
      localStorage.setItem('guestCart', JSON.stringify({
        items: state.items,
        totalItems: state.totalItems,
        totalPrice: state.totalPrice
      }))
    }
  }, [state.items, state.totalItems, state.totalPrice, isAuthenticated])

  // Add item to cart
  const addToCart = async (product, quantity = 1) => {
    try {
      dispatch({ type: 'CART_START' })

      if (isAuthenticated) {
        await cartService.addToCart({
          productId: product._id,
          quantity,
          price: product.discountPrice || product.price
        })
        
        // Fetch updated cart
        const response = await cartService.getCart()
        dispatch({
          type: 'SET_CART',
          payload: response.data.cart
        })
      } else {
        // Add to local state for guest users
        dispatch({
          type: 'ADD_TO_CART',
          payload: {
            product,
            quantity,
            price: product.discountPrice || product.price
          }
        })
      }

      dispatch({ type: 'CART_SUCCESS' })
      toast.success(`${product.name} added to cart!`)
      return { success: true }
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to add item to cart'
      dispatch({
        type: 'CART_FAILURE',
        payload: message
      })
      toast.error(message)
      return { success: false, error: message }
    }
  }

  // Update cart item quantity
  const updateCartItem = async (productId, quantity) => {
    try {
      dispatch({ type: 'CART_START' })

      if (isAuthenticated) {
        if (quantity === 0) {
          await cartService.removeFromCart(productId)
        } else {
          await cartService.updateCartItem(productId, { quantity })
        }
        
        // Fetch updated cart
        const response = await cartService.getCart()
        dispatch({
          type: 'SET_CART',
          payload: response.data.cart
        })
      } else {
        // Update local state for guest users
        dispatch({
          type: 'UPDATE_CART_ITEM',
          payload: { productId, quantity }
        })
      }

      dispatch({ type: 'CART_SUCCESS' })
      return { success: true }
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to update cart item'
      dispatch({
        type: 'CART_FAILURE',
        payload: message
      })
      toast.error(message)
      return { success: false, error: message }
    }
  }

  // Remove item from cart
  const removeFromCart = async (productId) => {
    try {
      dispatch({ type: 'CART_START' })

      if (isAuthenticated) {
        await cartService.removeFromCart(productId)
        
        // Fetch updated cart
        const response = await cartService.getCart()
        dispatch({
          type: 'SET_CART',
          payload: response.data.cart
        })
      } else {
        // Remove from local state for guest users
        dispatch({
          type: 'REMOVE_FROM_CART',
          payload: productId
        })
      }

      dispatch({ type: 'CART_SUCCESS' })
      toast.success('Item removed from cart')
      return { success: true }
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to remove item from cart'
      dispatch({
        type: 'CART_FAILURE',
        payload: message
      })
      toast.error(message)
      return { success: false, error: message }
    }
  }

  // Clear cart
  const clearCart = async () => {
    try {
      dispatch({ type: 'CART_START' })

      if (isAuthenticated) {
        await cartService.clearCart()
      } else {
        localStorage.removeItem('guestCart')
      }

      dispatch({ type: 'CLEAR_CART' })
      dispatch({ type: 'CART_SUCCESS' })
      return { success: true }
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to clear cart'
      dispatch({
        type: 'CART_FAILURE',
        payload: message
      })
      return { success: false, error: message }
    }
  }

  // Get cart summary
  const getCartSummary = () => {
    const itemsPrice = state.totalPrice
    const taxRate = 0.18 // 18% tax
    const taxPrice = Math.round(itemsPrice * taxRate * 100) / 100
    const shippingPrice = itemsPrice > 500 ? 0 : 50 // Free shipping above 500
    const totalPrice = itemsPrice + taxPrice + shippingPrice

    return {
      itemsCount: state.totalItems,
      itemsPrice: Math.round(itemsPrice * 100) / 100,
      taxPrice,
      shippingPrice,
      totalPrice: Math.round(totalPrice * 100) / 100,
      freeShippingEligible: itemsPrice > 500,
      amountForFreeShipping: itemsPrice > 500 ? 0 : Math.max(0, 500 - itemsPrice)
    }
  }

  // Clear error
  const clearError = () => {
    dispatch({ type: 'CLEAR_ERROR' })
  }

  const value = {
    ...state,
    addToCart,
    updateCartItem,
    removeFromCart,
    clearCart,
    getCartSummary,
    clearError
  }

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCart must be used within a CartProvider')
  }
  return context
}
