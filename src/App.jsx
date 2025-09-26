import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import HomeScreen from "./HomeScreen";
import AboutScreen from "./AboutScreen";
import CartScreen from "./CartScreen";
import CheckoutScreen from "./CheckoutScreen";
import ShopScreen from "./ShopScreen";
import ProductScreen from "./ProductScreen";
import LoginScreen from "./LoginScreen";
import RegisterScreen from "./RegisterScreen";
import ContactScreen from "./ContactScreen";
import React from "react";
import { useContext, useEffect, useState } from "react";
import { AuthContext } from "./AuthContext/AuthContext.js";
import { CartContext } from "./AuthContext/CartContext.js";
import axios from "axios";

function App() {
  const { user, setUser, logout } = useContext(AuthContext);
  const { cartItemCount } = useContext(CartContext);
  const [isLoading, setIsLoading] = useState(true);

  // logout functionality
  // This function will be called when the user clicks the logout link
  const handleLogout = () => {
    logout(); 
  };
  

  // Function to toggle mobile menu visibility

  useEffect(() => {
    const userString = localStorage.getItem("user");
    if (userString && userString !== "undefined" && userString !== "null") {
      try {
        const userData = JSON.parse(userString);
        setUser(userData);
        if (userData.userId) {
          axios.defaults.headers.common[
            "Authorization"
          ] = `Bearer ${userData.userId}`;
        }
      } catch (error) {
        console.error("Error parsing user data from localStorage:", error);
        localStorage.removeItem("user"); // Remove invalid data
      }
    }
    setIsLoading(false);
  }, [setUser]);

  if (isLoading) {
    return <div>Loading...</div>;
  }

  return (
    <Router>
      <header>
        <nav className="nav-bar">
          <a id="logo" href="/">
            <img
              src="../src/assets/logos/FA.png"
              alt="FragranceAroma"
              width={160}
              height={150}
            />
          </a>
          <div className="nav-bar-links">
            <ul>
              <li>
                <a href="/">Home</a>
              </li>
              <li>
                <a href="/shop">Shop</a>
              </li>
              <li>
                <a href="/about">About</a>
              </li>
              <li>
                <a href="/contact">Contact</a>
              </li>
              <li>
                <a href="/cart" style={{ position: 'relative' }}>
                  Cart
                  {cartItemCount > 0 && (
                    <span 
                      style={{
                        position: 'absolute',
                        top: '-8px',
                        right: '-8px',
                        backgroundColor: '#ff4444',
                        color: 'white',
                        borderRadius: '50%',
                        width: '20px',
                        height: '20px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '12px',
                        fontWeight: 'bold',
                        minWidth: '20px',
                        textAlign: 'center'
                      }}
                    >
                      {cartItemCount > 99 ? '99+' : cartItemCount}
                    </span>
                  )}
                </a>
              </li>
              {!user && (
                <>
                  <li>
                    <a href="/login">Login</a>
                  </li>
                  <li>
                    <a href="/register">Register</a>
                  </li>
                </>
              )}
              {user && (
                <li>
                  <a onClick={handleLogout} style={{ cursor: 'pointer' }}>Logout</a>
                </li>
              )}
            </ul>
            <button
              onClick={() => (window.location.href = "/shop")}
              className="button-style"
            >
              Explore Now
            </button>
          </div>
        </nav>
        <nav className="nav-bar-responsive" aria-label="Mobile navigation">
          <a id="logo" href="#">
            FragranceAroma
          </a>
          <button
            className="menu-toggle"
            aria-expanded="false"
            aria-controls="mobile-menu"
            aria-label="Menu"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width={40}
              height={40}
              fill="currentColor"
              className="bi bi-list"
              viewBox="0 0 16 16"
            >
              <path
                fillRule="evenodd"
                d="M2.5 12a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5m0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5m0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5"
              />
            </svg>
          </button>
        </nav>
      </header>

      <Routes>
        <Route path="/" element={<HomeScreen />} />
        <Route path="/about" element={<AboutScreen />} />
        <Route path="/cart" element={<CartScreen />} />
        <Route path="/checkout" element={<CheckoutScreen />} />
        <Route path="/shop" element={<ShopScreen />} />
        <Route path="/product/:productId" element={<ProductScreen />} />
        <Route path="/login" element={<LoginScreen />} />
        <Route path="/register" element={<RegisterScreen />} />
        <Route path="/contact" element={<ContactScreen />} />
      </Routes>
      <footer id="footer">
        <div>
          <h2 class="big-text">FragranceAroma</h2>
          <p>
            Since 2010, FragranceAroma has been crafting luxury fragrances that
            capture the fragrance of elegance and sophistication.
          </p>
          <p>
            &copy; <span id="current-year">2024</span> FragranceAroma - All
            rights Reserved
          </p>
        </div>
        <div>
          <h2 class="big-text">Opening Times</h2>
          <p>
            Monday-Friday: 10:00 - 23:00
            <br />
            Saturday: 10:00 - 19:00
          </p>
          <div id="social-logos">
            <a href="#">
              <img src="../src/assets/logos/facebook.png" alt="Facebook" />
            </a>
            <a href="#">
              <img src="../src/assets/logos/instagram.png" alt="Instagram" />
            </a>
            <a href="#">
              <img src="../src/assets/logos/twitter.png" alt="Twitter" />
            </a>
            <a href="#">
              <img src="../src/assets/logos/pinterest.png" alt="Pinterest" />
            </a>
          </div>
        </div>
      </footer>
    </Router>
  );
}

export default App;
