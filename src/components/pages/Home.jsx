import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  const featuredProducts = [
    {
      id: 1,
      name: "Ceylon Arrack",
      category: "TRADITIONAL HERITAGE",
      description: "Our signature spirit, distilled from the finest coconut flower nectar",
      image: "https://images.unsplash.com/photo-1569529465841-dfecdab7503b?w=400"
    },
    {
      id: 2,
      name: "Premium Rum",
      category: "CARIBBEAN EXCELLENCE",
      description: "Aged to perfection in oak barrels for a smooth, rich character",
      image: "https://images.unsplash.com/photo-1598018553943-cb43ed60ae95?w=400"
    },
    {
      id: 3,
      name: "Colombo Gin",
      category: "MODERN CLASSIC",
      description: "Botanical gin infused with exotic Sri Lankan spices",
      image: "https://images.unsplash.com/photo-1608885898957-a559228e8749?w=400"
    }
  ];

  const awards = [
    {
      icon: "🏆",
      title: "International Spirits Challenge",
      year: "2023",
      achievement: "Double Gold Medal"
    },
    {
      icon: "🥇",
      title: "World Spirits Competition",
      year: "2022",
      achievement: "Best Ceylon Arrack"
    },
    {
      icon: "⭐",
      title: "San Francisco Spirits",
      year: "2023",
      achievement: "Gold Medal Winner"
    }
  ];

  const stats = [
    { value: "112+", label: "Years Legacy" },
    { value: "50+", label: "Awards Won" },
    { value: "60+", label: "Countries" }
  ];

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1 className="hero-title">Crafted Excellence Since 1912</h1>
          <p className="hero-subtitle">
            Premium Ceylon spirits distilled with heritage, passion, and
            uncompromising quality
          </p>
          <div className="hero-buttons">
            <Link to="/products" className="btn-primary">
              <span>Explore Our Collection</span>
              <span className="btn-icon">+</span>
            </Link>
            <Link to="/about" className="btn-secondary">
              Our Heritage
            </Link>
          </div>
        </div>
        <div className="hero-scroll-indicator">
          <div className="scroll-icon">
            <svg viewBox="0 0 100 200" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* Bottle Cap */}
              <rect x="35" y="5" width="30" height="15" rx="2" fill="#2c2c2c" stroke="#c9a227" strokeWidth="1"/>
              <rect x="38" y="8" width="24" height="3" fill="#c9a227" opacity="0.6"/>
              
              {/* Bottle Neck */}
              <path d="M 38 20 L 35 35 L 35 45 L 65 45 L 65 35 L 62 20 Z" fill="url(#glassGradient)" stroke="#c9a227" strokeWidth="1.5"/>
              
              {/* Bottle Body */}
              <path d="M 25 45 Q 23 50 23 60 L 23 165 Q 23 175 28 180 L 72 180 Q 77 175 77 165 L 77 60 Q 77 50 75 45 Z" fill="url(#glassGradient)" stroke="#c9a227" strokeWidth="2"/>
              
              {/* Liquid */}
              <ellipse cx="50" cy="80" rx="22" ry="3" fill="#c9a227" opacity="0.3"/>
              <rect x="28" y="80" width="44" height="85" fill="url(#liquidGradient)" opacity="0.4" rx="2"/>
              
              {/* Bottle Bottom */}
              <ellipse cx="50" cy="180" rx="24" ry="8" fill="#1a1a1a" opacity="0.3"/>
              
              {/* Label */}
              <rect x="30" y="100" width="40" height="50" fill="#0d0d0d" opacity="0.2" stroke="#c9a227" strokeWidth="0.5"/>
              <text x="50" y="122" textAnchor="middle" fill="#c9a227" fontSize="8" fontFamily="serif" fontWeight="bold">CEYLON</text>
              <text x="50" y="133" textAnchor="middle" fill="#c9a227" fontSize="6" fontFamily="serif">ARRACK</text>
              
              {/* Highlights/Shine */}
              <ellipse cx="40" cy="70" rx="8" ry="25" fill="white" opacity="0.15"/>
              <ellipse cx="44" cy="90" rx="4" ry="15" fill="white" opacity="0.25"/>
              
              {/* Gradients */}
              <defs>
                <linearGradient id="glassGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#1a1a1a" stopOpacity="0.6"/>
                  <stop offset="50%" stopColor="#2c2c2c" stopOpacity="0.3"/>
                  <stop offset="100%" stopColor="#1a1a1a" stopOpacity="0.6"/>
                </linearGradient>
                <linearGradient id="liquidGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#c9a227" stopOpacity="0.6"/>
                  <stop offset="50%" stopColor="#e8c547" stopOpacity="0.8"/>
                  <stop offset="100%" stopColor="#c9a227" stopOpacity="0.6"/>
                </linearGradient>
              </defs>
            </svg>
          </div>
        </div>
      </section>

      {/* Premium Collection Section */}
      <section className="collection-section">
        <div className="container">
          <div className="section-header">
            <h2>Our Premium Collection</h2>
            <p>Each bottle represents generations of masterful distillation and unwavering dedication to craft</p>
          </div>

          <div className="collection-showcase">
            <div className="collection-image">
              <img 
                src="https://images.unsplash.com/photo-1569529465841-dfecdab7503b?w=800" 
                alt="Premium Spirit Collection"
              />
            </div>
          </div>

          <div className="products-grid">
            {featuredProducts.map((product) => (
              <div key={product.id} className="product-card">
                <span className="product-category">{product.category}</span>
                <h3 className="product-name">{product.name}</h3>
                <p className="product-description">{product.description}</p>
                <Link to={`/products/${product.id}`} className="product-link">
                  Learn More
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Heritage Section */}
      <section className="heritage-section">
        <div className="container">
          <div className="heritage-content">
            <div className="heritage-image">
              <img 
                src="https://images.unsplash.com/photo-1527281400683-1aae777175f8?w=600" 
                alt="Master Distiller"
              />
            </div>
            <div className="heritage-text">
              <span className="heritage-label">OUR HERITAGE</span>
              <h2>A Century of Craftsmanship</h2>
              <p>
                Since 1912, our distillery has been at the forefront of premium spirits production in Ceylon. 
                What began as a small family operation has grown into an internationally recognized brand, 
                yet we've never lost sight of our roots.
              </p>
              <p>
                Every bottle we produce is a testament to our master distillers' expertise and our commitment 
                to traditional methods enhanced by modern precision. We source only the finest ingredients 
                and age our spirits with patience and care.
              </p>
              <p>
                Our copper pot stills, some over 80 years old, work in harmony with cutting-edge technology 
                to create spirits that honor our past while embracing the future.
              </p>
              <div className="heritage-stats">
                {stats.map((stat, index) => (
                  <div key={index} className="stat-item">
                    <span className="stat-value">{stat.value}</span>
                    <span className="stat-label">{stat.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Awards Section */}
      <section className="awards-section">
        <div className="container">
          <div className="section-header light">
            <h2>Award-Winning Excellence</h2>
            <p>Our commitment to quality has been recognized by the world's most prestigious spirits competitions</p>
          </div>

          <div className="awards-grid">
            {awards.map((award, index) => (
              <div key={index} className="award-card">
                <div className="award-icon">{award.icon}</div>
                <h3 className="award-title">{award.title}</h3>
                <span className="award-year">{award.year}</span>
                <p className="award-achievement">{award.achievement}</p>
              </div>
            ))}
          </div>

          <p className="awards-description">
            Our spirits have consistently earned top honors at international competitions, validating our master distillers' dedication to 
            perfection and our unwavering commitment to quality craftsmanship.
          </p>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>Experience the Legacy</h2>
            <p>Visit our distillery or explore our collection online</p>
            <div className="cta-buttons">
              <Link to="/products" className="btn-primary">
                Shop Collection
              </Link>
              <Link to="/contact" className="btn-secondary">
                Plan Your Visit
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;