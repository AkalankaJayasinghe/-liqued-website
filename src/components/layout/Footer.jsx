import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>Liquedd</h3>
            <p>Premium beverages for every occasion. Experience the difference with our carefully crafted drinks.</p>
          </div>
          
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="/">Home</a></li>
              <li><a href="/about">About</a></li>
              <li><a href="/products">Products</a></li>
              <li><a href="/contact">Contact</a></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>Contact Info</h4>
            <div className="contact-info">
              <p>📧 info@liquedd.com</p>
              <p>📞 +1 (555) 123-4567</p>
              <p>📍 123 Beverage Street, City, State 12345</p>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; 2025 Liquedd. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;