import React, { useState, useContext, useEffect, useCallback } from 'react';
import { CartContext } from './CartContext.js';
import { AuthContext } from './AuthContext.js';
import { cartAPI } from '../services/api.js';

export const CartProvider = ({ children }) => {
  const [cartItemCount, setCartItemCount] = useState(0);
  const { user } = useContext(AuthContext);

  // Function to fetch and update cart count
  const updateCartCount = useCallback(async () => {
    if (!user?.userId) {
      setCartItemCount(0);
      return;
    }

    try {
      const response = await cartAPI.getCart(user.userId);
      const items = response.data?.items || response.data || [];
      const count = Array.isArray(items) ? items.reduce((total, item) => total + (parseInt(item.quantity) || 0), 0) : 0;
      setCartItemCount(count);
    } catch (error) {
      // If cart doesn't exist or error occurs, set count to 0
      if (error.response?.status === 404) {
        setCartItemCount(0);
      } else {
        console.error('Error fetching cart count:', error);
      }
    }
  }, [user?.userId]);

  // Update cart count when user changes
  useEffect(() => {
    updateCartCount();
  }, [updateCartCount]);

  // Function to increment cart count (called when item is added)
  const incrementCartCount = (quantity = 1) => {
    setCartItemCount(prev => prev + quantity);
  };

  // Function to decrement cart count (called when item is removed)
  const decrementCartCount = (quantity = 1) => {
    setCartItemCount(prev => Math.max(0, prev - quantity));
  };

  // Function to reset cart count (called after checkout)
  const resetCartCount = () => {
    setCartItemCount(0);
  };

  const value = {
    cartItemCount,
    updateCartCount,
    incrementCartCount,
    decrementCartCount,
    resetCartCount
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};
