import React, { useState, useContext, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from './AuthContext/AuthContext.js';
import { CartContext } from './AuthContext/CartContext.js';
import { cartAPI, orderAPI } from './services/api';

export default function CheckoutScreen() {
  const { user } = useContext(AuthContext);
  const { resetCartCount } = useContext(CartContext);
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [orderLoading, setOrderLoading] = useState(false);
  const [formData, setFormData] = useState({
    shippingAddress: '',
    city: '',
    postalCode: ''
  });

  const fetchCartItems = useCallback(async () => {
    try {
      const response = await cartAPI.getCart(user.userId);
      
      // Handle different response structures
      const items = response.data?.items || response.data || [];
      setCartItems(Array.isArray(items) ? items : []);
    } catch (err) {
      console.error('Error fetching cart items:', err);
      
      // Check if it's a 404 error (cart not found) - treat as empty cart
      if (err.response?.status === 404) {
        setCartItems([]);
      }
    } finally {
      setLoading(false);
    }
  }, [user.userId]);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    fetchCartItems();
  }, [user, navigate, fetchCartItems]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const calculateTotal = () => {
    return cartItems.reduce((total, item) => {
      const price = Number(item.price) || 0;
      const quantity = Number(item.quantity) || 0;
      return total + (price * quantity);
    }, 0);
  };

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
    } catch (err) {
      console.error('Error updating quantity:', err);
      console.error('Error response:', err.response);
      alert(`Failed to update quantity: ${err.response?.data?.message || err.message}`);
    }
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    
    if (cartItems.length === 0) {
      alert('Your cart is empty');
      return;
    }

    setOrderLoading(true);
    try {
      const orderData = {
        userId: user.userId,
        items: cartItems,
        totalAmount: calculateTotal(),
        shippingAddress: `${formData.shippingAddress}, ${formData.city}, ${formData.postalCode}`,
        paymentMethod: 'Cash on Delivery'
      };

      await orderAPI.createOrder(orderData);
      
      // Clear cart items after successful order
      for (const item of cartItems) {
        await cartAPI.deleteCartItem(item._id);
      }

      // Reset cart count in context
      resetCartCount();

      alert('Order placed successfully!');
      navigate('/');
    } catch (err) {
      console.error('Error placing order:', err);
      alert('Failed to place order. Please try again.');
    } finally {
      setOrderLoading(false);
    }
  };

  if (loading) {
    return (
      <main style={{ padding: '2rem', textAlign: 'center' }}>
        <h2>Loading checkout...</h2>
      </main>
    );
  }

  if (cartItems.length === 0) {
    return (
      <main style={{ padding: '2rem', textAlign: 'center' }}>
        <h2>Your Cart is Empty</h2>
        <p>Add some items to your cart before checkout</p>
        <button 
          className="button-style" 
          onClick={() => navigate('/shop')}
        >
          Continue Shopping
        </button>
      </main>
    );
  }

  return (
    <main style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
      <h1 style={{ textAlign: 'center', marginBottom: '2rem' }}>Checkout</h1>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem' }}>
        
        {/* Order Summary */}
        <div>
          <h2>Order Summary</h2>
          <div style={{ backgroundColor: '#f8f9fa', padding: '1.5rem', borderRadius: '10px' }}>
            {cartItems.map((item) => (
              <div key={item._id} style={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'center',
                borderBottom: '1px solid #ddd',
                paddingBottom: '1rem',
                marginBottom: '1rem'
              }}>
                <div style={{ flex: 1 }}>
                  <h4 style={{ margin: '0 0 0.5rem 0' }}>{item.name}</h4>
                  <div style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: '10px',
                    marginTop: '10px'
                  }}>
                    <span>Qty:</span>
                    <button 
                      onClick={() => updateQuantity(item._id, parseInt(item.quantity) - 1)}
                      disabled={parseInt(item.quantity) <= 1}
                      style={{
                        backgroundColor: '#f0f0f0',
                        border: '1px solid #ccc',
                        borderRadius: '3px',
                        width: '25px',
                        height: '25px',
                        cursor: 'pointer',
                        fontSize: '14px'
                      }}
                    >
                      -
                    </button>
                    <span style={{ 
                      padding: '3px 10px', 
                      border: '1px solid #ccc', 
                      borderRadius: '3px',
                      minWidth: '30px',
                      textAlign: 'center',
                      fontSize: '14px'
                    }}>
                      {item.quantity}
                    </span>
                    <button 
                      onClick={() => updateQuantity(item._id, parseInt(item.quantity) + 1)}
                      style={{
                        backgroundColor: '#f0f0f0',
                        border: '1px solid #ccc',
                        borderRadius: '3px',
                        width: '25px',
                        height: '25px',
                        cursor: 'pointer',
                        fontSize: '14px'
                      }}
                    >
                      +
                    </button>
                  </div>
                </div>
                <p style={{ margin: 0, fontWeight: 'bold', marginLeft: '15px' }}>${(Number(item.price || 0) * Number(item.quantity || 0)).toFixed(2)}</p>
              </div>
            ))}
            <div style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              fontSize: '1.2rem', 
              fontWeight: 'bold',
              marginTop: '1rem',
              paddingTop: '1rem',
              borderTop: '2px solid #333'
            }}>
              <span>Total:</span>
              <span>${calculateTotal().toFixed(2)}</span>
            </div>
          </div>
        </div>

        {/* Checkout Form */}
        <div>
          <h2>Shipping Information</h2>
          <form onSubmit={handlePlaceOrder} style={{ backgroundColor: '#f8f9fa', padding: '1.5rem', borderRadius: '10px' }}>
            
            <div style={{ marginBottom: '1rem' }}>
              <label htmlFor="shippingAddress" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>
                Shipping Address
              </label>
              <input
                type="text"
                id="shippingAddress"
                name="shippingAddress"
                value={formData.shippingAddress}
                onChange={handleInputChange}
                required
                style={{ 
                  width: '100%', 
                  padding: '0.75rem', 
                  border: '1px solid #ccc', 
                  borderRadius: '5px',
                  fontSize: '1rem'
                }}
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
              <div>
                <label htmlFor="city" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>
                  City
                </label>
                <input
                  type="text"
                  id="city"
                  name="city"
                  value={formData.city}
                  onChange={handleInputChange}
                  required
                  style={{ 
                    width: '100%', 
                    padding: '0.75rem', 
                    border: '1px solid #ccc', 
                    borderRadius: '5px',
                    fontSize: '1rem'
                  }}
                />
              </div>
              <div>
                <label htmlFor="postalCode" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>
                  Postal Code
                </label>
                <input
                  type="text"
                  id="postalCode"
                  name="postalCode"
                  value={formData.postalCode}
                  onChange={handleInputChange}
                  required
                  style={{ 
                    width: '100%', 
                    padding: '0.75rem', 
                    border: '1px solid #ccc', 
                    borderRadius: '5px',
                    fontSize: '1rem'
                  }}
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={orderLoading}
              style={{
                width: '100%',
                padding: '1rem',
                backgroundColor: '#d4af37',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                fontSize: '1.1rem',
                fontWeight: '600',
                cursor: orderLoading ? 'not-allowed' : 'pointer',
                opacity: orderLoading ? 0.7 : 1
              }}
            >
              {orderLoading ? 'Placing Order...' : `Place Order - $${calculateTotal().toFixed(2)}`}
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}
