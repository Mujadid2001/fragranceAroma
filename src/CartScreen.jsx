import React, { useContext, useEffect, useState, useCallback } from 'react';
import { AuthContext } from './AuthContext/AuthContext.js';
import { CartContext } from './AuthContext/CartContext.js';
import { cartAPI } from './services/api';
import { useNavigate } from 'react-router-dom';

const CartScreen = () => {
  const { user } = useContext(AuthContext);
  const { decrementCartCount, updateCartCount } = useContext(CartContext);
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const fetchCartItems = useCallback(async () => {
    try {
      setLoading(true);
      setError(null); // Clear previous errors
      const response = await cartAPI.getCart(user.userId);  // Use userId instead of id
      
      // Handle different response structures
      const items = response.data?.items || response.data || [];
      const processedItems = Array.isArray(items) ? items : [];
      
      setCartItems(processedItems);
    } catch (err) {
      console.error('Error fetching cart items:', err);
      
      // Check if it's a 404 error (cart not found) - treat as empty cart
      if (err.response?.status === 404) {
        setCartItems([]);
      } else {
        setError('Failed to load cart items');
      }
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    if (user) {
      fetchCartItems();
    } else {
      setLoading(false);
    }
  }, [user, fetchCartItems]);

  const updateQuantity = async (itemId, newQuantity) => {
    if (newQuantity < 1) {
      return;
    }

    try {
      console.log('Updating quantity for item:', itemId, 'to:', newQuantity);
      const response = await cartAPI.updateCartItem(itemId, newQuantity);
      console.log('Update response:', response);
      
      // Update local state
      setCartItems(cartItems.map(item => 
        item._id === itemId 
          ? { ...item, quantity: newQuantity }
          : item
      ));
      
      // Update cart count - calculate the difference
      updateCartCount();
    } catch (err) {
      console.error('Error updating quantity:', err);
      console.error('Error response:', err.response);
      setError(`Failed to update quantity: ${err.response?.data?.message || err.message}`);
    }
  };

  const removeFromCart = async (itemId) => {
    try {
      // Find the item to get its quantity before removing
      const itemToRemove = cartItems.find(item => item._id === itemId);
      const quantityToRemove = itemToRemove ? parseInt(itemToRemove.quantity) || 0 : 0;
      
      await cartAPI.deleteCartItem(itemId);
      
      // Remove item from local state
      setCartItems(cartItems.filter(item => item._id !== itemId));
      
      // Decrement cart count
      decrementCartCount(quantityToRemove);
    } catch (err) {
      console.error('Error removing item from cart:', err);
      setError('Failed to remove item from cart');
    }
  };

  const calculateTotal = () => {
    return cartItems.reduce((total, item) => {
      const price = Number(item.price) || 0;
      const quantity = Number(item.quantity) || 0;
      return total + (price * quantity);
    }, 0);
  };

  const handleCheckout = () => {
    if (cartItems.length > 0) {
      navigate('/checkout');
    }
  };

  if (!user) {
    return (
      <div className="cart-screen">
        <div className="container">
          <h2>Shopping Cart</h2>
          <p>Please <a href="/login">login</a> to view your cart.</p>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="cart-screen">
        <div className="container">
          <h2>Shopping Cart</h2>
          <p>Loading cart items...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="cart-screen">
        <div className="container">
          <h2>Shopping Cart</h2>
          <p style={{ color: 'red' }}>{error}</p>
          <button onClick={fetchCartItems}>Retry</button>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-screen">
      <div className="container">
        <h2>Shopping Cart</h2>
        
        {cartItems.length === 0 ? (
          <div className="empty-cart">
            <p>Your cart is empty</p>
            <button onClick={() => navigate('/shop')} className="continue-shopping-btn">
              Continue Shopping
            </button>
          </div>
        ) : (
          <>
            <div className="cart-items">
              {cartItems.map((item) => (
                <div key={item._id} className="cart-item">
                  <div className="item-image">
                    <img src={item.image || '/images/perfume-image1.jpg'} alt={item.name} />
                  </div>
                  <div className="item-details">
                    <h3>{item.name}</h3>
                    <p className="item-price">${Number(item.price || 0).toFixed(2)}</p>
                    <div className="quantity-controls" style={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      gap: '10px', 
                      marginTop: '10px' 
                    }}>
                      <span>Quantity:</span>
                      <button 
                        onClick={() => updateQuantity(item._id, parseInt(item.quantity) - 1)}
                        disabled={parseInt(item.quantity) <= 1}
                        style={{
                          backgroundColor: '#f0f0f0',
                          border: '1px solid #ccc',
                          borderRadius: '4px',
                          width: '30px',
                          height: '30px',
                          cursor: 'pointer',
                          fontSize: '16px'
                        }}
                      >
                        -
                      </button>
                      <span style={{ 
                        padding: '5px 15px', 
                        border: '1px solid #ccc', 
                        borderRadius: '4px',
                        minWidth: '40px',
                        textAlign: 'center'
                      }}>
                        {item.quantity}
                      </span>
                      <button 
                        onClick={() => updateQuantity(item._id, parseInt(item.quantity) + 1)}
                        style={{
                          backgroundColor: '#f0f0f0',
                          border: '1px solid #ccc',
                          borderRadius: '4px',
                          width: '30px',
                          height: '30px',
                          cursor: 'pointer',
                          fontSize: '16px'
                        }}
                      >
                        +
                      </button>
                    </div>
                  </div>
                  <div className="item-total">
                    <p>${(Number(item.price || 0) * Number(item.quantity || 0)).toFixed(2)}</p>
                    <button 
                      onClick={() => removeFromCart(item._id)}
                      className="remove-btn"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="cart-summary">
              <div className="total-section">
                <h3>Total: ${calculateTotal().toFixed(2)}</h3>
                <button 
                  onClick={handleCheckout}
                  className="checkout-btn"
                >
                  Proceed to Checkout
                </button>
                <button 
                  onClick={() => navigate('/shop')}
                  className="continue-shopping-btn"
                >
                  Continue Shopping
                </button>
              </div>
            </div>
          </>
        )}
      </div>
      
      <style jsx>{`
        .cart-screen {
          padding: 80px 0 60px;
          min-height: 100vh;
          background-color: #f8f9fa;
        }
        
        .container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 20px;
        }
        
        .cart-screen h2 {
          text-align: center;
          margin-bottom: 40px;
          color: #333;
          font-family: 'Playfair Display', serif;
        }
        
        .empty-cart {
          text-align: center;
          padding: 60px 20px;
        }
        
        .cart-items {
          margin-bottom: 40px;
        }
        
        .cart-item {
          display: flex;
          align-items: center;
          background: white;
          border-radius: 10px;
          padding: 20px;
          margin-bottom: 20px;
          box-shadow: 0 2px 10px rgba(0,0,0,0.1);
        }
        
        .item-image {
          width: 100px;
          height: 100px;
          margin-right: 20px;
        }
        
        .item-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          border-radius: 8px;
        }
        
        .item-details {
          flex: 1;
        }
        
        .item-details h3 {
          margin: 0 0 10px 0;
          color: #333;
          font-family: 'Playfair Display', serif;
        }
        
        .item-price {
          font-size: 18px;
          font-weight: 600;
          color: #d4af37;
          margin: 0 0 10px 0;
        }
        
        .quantity-controls {
          color: #666;
        }
        
        .item-total {
          text-align: right;
        }
        
        .item-total p {
          font-size: 20px;
          font-weight: 600;
          color: #333;
          margin: 0 0 10px 0;
        }
        
        .remove-btn {
          background-color: #dc3545;
          color: white;
          border: none;
          padding: 8px 16px;
          border-radius: 5px;
          cursor: pointer;
          transition: background-color 0.3s;
        }
        
        .remove-btn:hover {
          background-color: #c82333;
        }
        
        .cart-summary {
          background: white;
          border-radius: 10px;
          padding: 30px;
          box-shadow: 0 2px 10px rgba(0,0,0,0.1);
        }
        
        .total-section {
          text-align: center;
        }
        
        .total-section h3 {
          font-size: 24px;
          color: #333;
          margin-bottom: 20px;
          font-family: 'Playfair Display', serif;
        }
        
        .checkout-btn, .continue-shopping-btn {
          background-color: #d4af37;
          color: white;
          border: none;
          padding: 15px 30px;
          border-radius: 8px;
          font-size: 16px;
          font-weight: 600;
          cursor: pointer;
          margin: 10px;
          transition: all 0.3s;
          text-decoration: none;
          display: inline-block;
        }
        
        .continue-shopping-btn {
          background-color: #6c757d;
        }
        
        .checkout-btn:hover {
          background-color: #b8941f;
          transform: translateY(-2px);
        }
        
        .continue-shopping-btn:hover {
          background-color: #5a6268;
          transform: translateY(-2px);
        }
        
        @media (max-width: 768px) {
          .cart-item {
            flex-direction: column;
            text-align: center;
          }
          
          .item-image {
            margin-right: 0;
            margin-bottom: 15px;
          }
          
          .item-total {
            text-align: center;
            margin-top: 15px;
          }
        }
      `}</style>
    </div>
  );
};

export default CartScreen;
