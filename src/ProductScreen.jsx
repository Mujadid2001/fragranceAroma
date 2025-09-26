import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { productAPI, cartAPI } from './services/api';
import { AuthContext } from './AuthContext/AuthContext.js';
import { CartContext } from './AuthContext/CartContext.js';

export default function ProductScreen() {
  const { productId } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const { incrementCartCount } = useContext(CartContext);
  
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await productAPI.getProduct(productId);
        setProduct(response.data);
      } catch (err) {
        setError('Product not found');
        console.error('Error fetching product:', err);
      } finally {
        setLoading(false);
      }
    };

    if (productId) {
      fetchProduct();
    }
  }, [productId]);

  const handleAddToCart = async () => {
    if (!user) {
      alert('Please login to add items to cart');
      navigate('/login');
      return;
    }

    try {
      await cartAPI.addToCart({
        userId: user.userId,  // Use userId from user object
        productId: product._id,
        name: product.name,
        image: product.photo,
        price: product.price,
        quantity: quantity
      });
      
      // Increment cart count in context
      incrementCartCount(quantity);
      
      alert(`${product.name} added to cart!`);
    } catch (err) {
      console.error('Error adding to cart:', err);
      alert('Failed to add item to cart. Please try again.');
    }
  };

  const handleBuyNow = () => {
    if (!user) {
      alert('Please login to purchase');
      navigate('/login');
      return;
    }
    // Add to cart and navigate to checkout
    handleAddToCart();
    setTimeout(() => {
      navigate('/checkout');
    }, 1000);
  };

  if (loading) {
    return (
      <main style={{ padding: '2rem', textAlign: 'center' }}>
        <h2>Loading product...</h2>
      </main>
    );
  }

  if (error || !product) {
    return (
      <main style={{ padding: '2rem', textAlign: 'center' }}>
        <h2>Product Not Found</h2>
        <p>{error}</p>
        <button 
          className="button-style" 
          onClick={() => navigate('/shop')}
        >
          Back to Shop
        </button>
      </main>
    );
  }

  return (
    <main>
      <section className="product-detail-container" style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
        <div className="product-detail-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', alignItems: 'start' }}>
          
          {/* Product Image */}
          <div className="product-image-container">
            <img
              src={product.photo}
              alt={product.name}
              style={{ width: '100%', maxWidth: '500px', borderRadius: '10px', boxShadow: '0 4px 10px rgba(0,0,0,0.1)' }}
              onError={(e) => {
                e.target.src = 'images/perfume-image1.jpg';
              }}
            />
          </div>

          {/* Product Details */}
          <div className="product-info">
            <nav style={{ marginBottom: '1rem' }}>
              <button 
                onClick={() => navigate('/shop')}
                style={{ background: 'none', border: 'none', color: '#666', cursor: 'pointer' }}
              >
                ← Back to Shop
              </button>
            </nav>

            <h1 className="large-text" style={{ marginBottom: '1rem' }}>{product.name}</h1>
            
            <div className="product-meta" style={{ marginBottom: '1rem' }}>
              <span className="category" style={{ backgroundColor: '#f0f0f0', padding: '0.5rem 1rem', borderRadius: '20px', fontSize: '0.9rem' }}>
                {product.category}
              </span>
              {product.brand && (
                <span style={{ marginLeft: '1rem', color: '#666' }}>by {product.brand}</span>
              )}
            </div>

            <div className="price" style={{ fontSize: '2rem', fontWeight: 'bold', color: '#2c3e50', marginBottom: '1rem' }}>
              ${product.price}
            </div>

            {product.size && (
              <div style={{ marginBottom: '1rem' }}>
                <strong>Size:</strong> {product.size}
              </div>
            )}

            {product.scent && (
              <div style={{ marginBottom: '1rem' }}>
                <strong>Scent Family:</strong> {product.scent}
              </div>
            )}

            {product.gender && (
              <div style={{ marginBottom: '1rem' }}>
                <strong>For:</strong> {product.gender}
              </div>
            )}

            <div className="description" style={{ marginBottom: '2rem', lineHeight: '1.6', color: '#555' }}>
              <h3>Description</h3>
              <p>{product.description}</p>
            </div>

            {product.averageRating > 0 && (
              <div style={{ marginBottom: '1rem' }}>
                <strong>Rating:</strong> ⭐ {product.averageRating}/5 ({product.totalReviews} reviews)
              </div>
            )}

            <div className="stock-info" style={{ marginBottom: '1rem' }}>
              {product.stock > 0 ? (
                <span style={{ color: 'green' }}>✓ In Stock ({product.stock} available)</span>
              ) : (
                <span style={{ color: 'red' }}>✗ Out of Stock</span>
              )}
            </div>

            {product.stock > 0 && (
              <>
                <div className="quantity-selector" style={{ marginBottom: '1rem' }}>
                  <label htmlFor="quantity" style={{ marginRight: '1rem' }}>Quantity:</label>
                  <select 
                    id="quantity"
                    value={quantity} 
                    onChange={(e) => setQuantity(Number(e.target.value))}
                    style={{ padding: '0.5rem', borderRadius: '5px', border: '1px solid #ccc' }}
                  >
                    {[...Array(Math.min(product.stock, 10))].map((_, i) => (
                      <option key={i + 1} value={i + 1}>{i + 1}</option>
                    ))}
                  </select>
                </div>

                <div className="action-buttons" style={{ display: 'flex', gap: '1rem' }}>
                  <button 
                    className="button-style"
                    onClick={handleAddToCart}
                    style={{ flex: 1 }}
                  >
                    Add to Cart
                  </button>
                  <button 
                    className="button-style"
                    onClick={handleBuyNow}
                    style={{ flex: 1, backgroundColor: '#e74c3c' }}
                  >
                    Buy Now
                  </button>
                </div>
              </>
            )}

            {product.tags && product.tags.length > 0 && (
              <div style={{ marginTop: '2rem' }}>
                <strong>Tags:</strong>
                <div style={{ marginTop: '0.5rem' }}>
                  {product.tags.map((tag, index) => (
                    <span 
                      key={index}
                      style={{ 
                        backgroundColor: '#ecf0f1', 
                        padding: '0.25rem 0.5rem', 
                        borderRadius: '15px', 
                        fontSize: '0.8rem',
                        marginRight: '0.5rem',
                        marginBottom: '0.5rem',
                        display: 'inline-block'
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
