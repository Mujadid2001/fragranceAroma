import React, { useState, useEffect, useContext } from "react";
import { productAPI, cartAPI } from './services/api';
import { AuthContext } from './AuthContext/AuthContext.js';
import { CartContext } from './AuthContext/CartContext.js';

export default function ShopScreen() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { user } = useContext(AuthContext);
  const { incrementCartCount } = useContext(CartContext);

  // Fetch products from backend
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await productAPI.getAllProducts();
        setProducts(response.data);
      } catch (err) {
        setError('Failed to load products');
        console.error('Error fetching products:', err);
        // Fallback to static products if API fails
        setProducts(getStaticProducts());
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // Handle add to cart
  const handleAddToCart = async (product) => {
    if (!user) {
      alert('Please login to add items to cart');
      return;
    }

    try {
      await cartAPI.addToCart({
        userId: user.userId,  // Use userId from user object
        productId: product._id,
        name: product.name,
        image: product.photo,
        price: product.price,
        quantity: 1
      });
      
      // Increment cart count in context
      incrementCartCount(1);
      
      alert(`${product.name} added to cart!`);
    } catch (err) {
      console.error('Error adding to cart:', err);
      alert('Failed to add item to cart. Please try again.');
    }
  };

  // Static products as fallback
  const getStaticProducts = () => [
    {
      _id: '1',
      name: 'Garden of Dreams',
      price: 49.99,
      photo: 'images/perfume-image1.jpg',
      description: 'For the romantic soul who finds beauty in every petal.',
      category: 'Perfume'
    },
    {
      _id: '2',
      name: 'Forest Mystique',
      price: 59.99,
      photo: 'images/perfume-image2.jpg',
      description: 'For the adventurous spirit who seeks depth.',
      category: 'Perfume'
    },
    {
      _id: '3',
      name: 'Sunrise Energy',
      price: 54.99,
      photo: 'images/perfume-image3.jpg',
      description: 'For the vibrant heart that radiates joy.',
      category: 'Perfume'
    },
    {
      _id: '4',
      name: 'Ocean Serenity',
      price: 52.99,
      photo: 'images/perfume-image4.jpg',
      description: 'For the peaceful mind seeking clarity.',
      category: 'Perfume'
    },
    {
      _id: '5',
      name: 'Midnight Elegance',
      price: 79.99,
      photo: 'images/perfume-image5.jpg',
      description: 'For the sophisticated soul who commands attention.',
      category: 'Perfume'
    },
    {
      _id: '6',
      name: 'Memory Makers Gift Set',
      price: 89.99,
      photo: 'images/perfume-image6.jpg',
      description: 'For those who celebrate connections.',
      category: 'Gift Set'
    }
  ];

  if (loading) {
    return (
      <main>
        <div style={{ textAlign: 'center', padding: '2rem' }}>
          <h2>Loading products...</h2>
        </div>
      </main>
    );
  }

  return (
    <main>
      <section className="container-4" aria-labelledby="products-heading">
        <h1 id="products-heading" className="big-text">
          Shop All Products
        </h1>
        <p>Explore our exquisite fragrance collections</p>
        
        {error && (
          <div style={{ color: 'red', textAlign: 'center', margin: '1rem' }}>
            {error}
          </div>
        )}
        
        <div className="container-4-collection">
          {products.map((product) => (
            <article key={product._id} className="product-item">
              <img
                src={product.photo}
                alt={product.name}
                onError={(e) => {
                  e.target.src = 'images/perfume-image1.jpg'; // Fallback image
                }}
              />
              <h3>{product.name}</h3>
              <p>${product.price}</p>
              {product.description && (
                <p className="product-description">{product.description}</p>
              )}
              <button 
                className="button-style add-to-cart"
                onClick={() => handleAddToCart(product)}
              >
                Add to Cart
              </button>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
