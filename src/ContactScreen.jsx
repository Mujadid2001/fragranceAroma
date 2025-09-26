import React from 'react';

export default function ContactScreen() {
  const containerStyle = {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '2rem',
    fontFamily: '"Open Sans", sans-serif'
  };

  const headerStyle = {
    textAlign: 'center',
    marginBottom: '3rem'
  };

  const titleStyle = {
    fontSize: '2.5rem',
    fontFamily: '"Playfair Display", serif',
    color: '#333',
    marginBottom: '1rem',
    fontWeight: '500'
  };

  const subtitleStyle = {
    fontSize: '1.1rem',
    color: '#666',
    maxWidth: '600px',
    margin: '0 auto',
    lineHeight: '1.6'
  };

  const gridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
    gap: '3rem',
    marginBottom: '3rem'
  };

  const contactInfoStyle = {
    padding: '2rem',
    backgroundColor: '#f9f9f9',
    borderRadius: '10px'
  };

  const sectionTitleStyle = {
    fontSize: '1.8rem',
    fontFamily: '"Playfair Display", serif',
    color: '#333',
    marginBottom: '2rem',
    fontWeight: '500'
  };

  const contactItemStyle = {
    display: 'flex',
    alignItems: 'flex-start',
    marginBottom: '2rem',
    padding: '1rem',
    backgroundColor: 'white',
    borderRadius: '8px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
  };

  const iconStyle = {
    width: '50px',
    height: '50px',
    backgroundColor: '#a56666',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: '1rem',
    flexShrink: 0
  };

  const contactTextStyle = {
    flex: 1
  };

  const contactTitleStyle = {
    fontSize: '1.2rem',
    fontWeight: '600',
    color: '#333',
    marginBottom: '0.5rem'
  };

  const contactDescStyle = {
    color: '#666',
    lineHeight: '1.5'
  };

  const socialSectionStyle = {
    marginTop: '2rem'
  };

  const socialLinksStyle = {
    display: 'flex',
    gap: '1rem',
    marginTop: '1rem'
  };

  const socialLinkStyle = {
    display: 'inline-block',
    width: '45px',
    height: '45px',
    backgroundColor: '#a56666',
    borderRadius: '50%',
    textAlign: 'center',
    lineHeight: '45px',
    color: 'white',
    textDecoration: 'none',
    transition: 'background-color 0.3s ease'
  };

  const businessHoursStyle = {
    marginTop: '3rem',
    padding: '2rem',
    background: 'linear-gradient(135deg, #f5f1f1 0%, #e3d7d7 100%)',
    borderRadius: '10px',
    textAlign: 'center'
  };

  const hoursGridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '2rem',
    marginTop: '2rem'
  };

  const hoursItemStyle = {
    padding: '1rem',
    backgroundColor: 'white',
    borderRadius: '8px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
  };

  return (
    <div style={containerStyle}>
      {/* Header Section */}
      <div style={headerStyle}>
        <h1 style={titleStyle}>Contact Us</h1>
        <p style={subtitleStyle}>
          We'd love to hear from you! Reach out to us for any questions about our fragrances, 
          orders, or just to share your fragrance journey with us.
        </p>
      </div>

      <div style={gridStyle}>
        {/* Contact Information */}
        <div style={contactInfoStyle}>
          <h2 style={sectionTitleStyle}>Get in Touch</h2>
          
          {/* Address */}
          <div style={contactItemStyle}>
            <div style={iconStyle}>
              <svg width="24" height="24" fill="white" viewBox="0 0 24 24">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
              </svg>
            </div>
            <div style={contactTextStyle}>
              <h3 style={contactTitleStyle}>Visit Our Store</h3>
              <p style={contactDescStyle}>
                123 Fragrance Boulevard<br/>
                Perfume District, NY 10001<br/>
                United States
              </p>
            </div>
          </div>

          {/* Phone */}
          <div style={contactItemStyle}>
            <div style={iconStyle}>
              <svg width="24" height="24" fill="white" viewBox="0 0 24 24">
                <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
              </svg>
            </div>
            <div style={contactTextStyle}>
              <h3 style={contactTitleStyle}>Call Us</h3>
              <p style={contactDescStyle}>
                +1 (555) 123-4567<br/>
                Mon - Fri: 9:00 AM - 6:00 PM EST<br/>
                Saturday: 10:00 AM - 4:00 PM EST
              </p>
            </div>
          </div>

          {/* Email */}
          <div style={contactItemStyle}>
            <div style={iconStyle}>
              <svg width="24" height="24" fill="white" viewBox="0 0 24 24">
                <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
              </svg>
            </div>
            <div style={contactTextStyle}>
              <h3 style={contactTitleStyle}>Email Us</h3>
              <p style={contactDescStyle}>
                info@fragrancearoma.com<br/>
                support@fragrancearoma.com<br/>
                orders@fragrancearoma.com
              </p>
            </div>
          </div>

          {/* Social Media */}
          <div style={socialSectionStyle}>
            <h3 style={contactTitleStyle}>Follow Us</h3>
            <div style={socialLinksStyle}>
              <a href="#" style={socialLinkStyle}>
                <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
                </svg>
              </a>
              <a href="#" style={socialLinkStyle}>
                <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0C5.374 0 0 5.373 0 12s5.374 12 12 12 12-5.373 12-12S18.626 0 12 0zm5.568 8.16c-.169 1.858-.896 3.391-2.184 4.679-1.288 1.287-2.821 2.014-4.679 2.184-.81.075-1.69.075-2.501 0-1.858-.17-3.391-.897-4.679-2.184C2.238 11.551 1.511 10.018 1.341 8.16c-.075-.81-.075-1.69 0-2.501.17-1.858.897-3.391 2.184-4.679C4.813 0.693 6.346-.034 8.204-.204c.81-.075 1.69-.075 2.501 0 1.858.17 3.391.897 4.679 2.184 1.287 1.288 2.014 2.821 2.184 4.679.075.81.075 1.69 0 2.501z"/>
                </svg>
              </a>
              <a href="#" style={socialLinkStyle}>
                <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.174-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.118.112.221.085.343-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.402.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.357-.629-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24.009 12.017 24.009c6.624 0 11.99-5.367 11.99-11.988C24.007 5.367 18.641.001 12.017.001z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Business Hours */}
      <div style={businessHoursStyle}>
        <h2 style={sectionTitleStyle}>Business Hours</h2>
        <div style={hoursGridStyle}>
          <div style={hoursItemStyle}>
            <h3 style={contactTitleStyle}>Store Hours</h3>
            <p style={contactDescStyle}>
              Monday - Friday: 10:00 AM - 8:00 PM<br/>
              Saturday: 10:00 AM - 6:00 PM<br/>
              Sunday: 12:00 PM - 5:00 PM
            </p>
          </div>
          <div style={hoursItemStyle}>
            <h3 style={contactTitleStyle}>Customer Support</h3>
            <p style={contactDescStyle}>
              Monday - Friday: 9:00 AM - 6:00 PM<br/>
              Saturday: 10:00 AM - 4:00 PM<br/>
              Sunday: Closed
            </p>
          </div>
          <div style={hoursItemStyle}>
            <h3 style={contactTitleStyle}>Online Orders</h3>
            <p style={contactDescStyle}>
              24/7 Online Shopping<br/>
              Same-day processing for orders<br/>
              placed before 2:00 PM EST
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
