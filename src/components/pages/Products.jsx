import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import './Products.css';

const Products = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [filters, setFilters] = useState({
    category: searchParams.get('category') || '',
    brand: '',
    size: '',
    priceRange: ''
  });
  const [sortBy, setSortBy] = useState('name');

  // Sample products data (in a real app, this would come from an API)
  const allProducts = useMemo(() => [
    {
      id: 1,
      name: "Premium Cola",
      category: "soft-drinks",
      brand: "Liquedd",
      size: "500ml",
      price: 3.99,
      description: "A refreshing cola with natural ingredients and a perfect balance of sweetness and fizz.",
      image: "/api/placeholder/300/300",
      featured: true
    },
    {
      id: 2,
      name: "Fresh Lemonade",
      category: "juices",
      brand: "Liquedd",
      size: "500ml",
      price: 4.49,
      description: "Made with real lemons and a hint of mint, this lemonade is the perfect thirst quencher.",
      image: "/api/placeholder/300/300",
      featured: true
    },
    {
      id: 3,
      name: "Energy Boost",
      category: "energy-drinks",
      brand: "Liquedd",
      size: "250ml",
      price: 5.99,
      description: "Natural energy drink with caffeine from green tea and essential vitamins.",
      image: "/api/placeholder/300/300",
      featured: true
    },
    {
      id: 4,
      name: "Sparkling Water",
      category: "water",
      brand: "Liquedd",
      size: "1L",
      price: 2.99,
      description: "Pure sparkling water with natural minerals for a crisp, clean taste.",
      image: "/api/placeholder/300/300",
      featured: false
    },
    {
      id: 5,
      name: "Orange Juice",
      category: "juices",
      brand: "Liquedd",
      size: "1L",
      price: 6.99,
      description: "100% pure orange juice with no added sugars or preservatives.",
      image: "/api/placeholder/300/300",
      featured: false
    },
    {
      id: 6,
      name: "Green Tea",
      category: "soft-drinks",
      brand: "Liquedd",
      size: "500ml",
      price: 3.49,
      description: "Refreshing green tea with natural antioxidants and subtle honey flavor.",
      image: "/api/placeholder/300/300",
      featured: false
    },
    {
      id: 7,
      name: "Sports Drink",
      category: "energy-drinks",
      brand: "Liquedd",
      size: "750ml",
      price: 4.99,
      description: "Electrolyte-rich sports drink for optimal hydration during workouts.",
      image: "/api/placeholder/300/300",
      featured: false
    },
    {
      id: 8,
      name: "Still Water",
      category: "water",
      brand: "Liquedd",
      size: "500ml",
      price: 1.99,
      description: "Pure, natural spring water in convenient portable bottles.",
      image: "/api/placeholder/300/300",
      featured: false
    }
  ], []);

  const categories = [
    { value: '', label: 'All Categories' },
    { value: 'soft-drinks', label: 'Soft Drinks' },
    { value: 'juices', label: 'Juices' },
    { value: 'energy-drinks', label: 'Energy Drinks' },
    { value: 'water', label: 'Water' }
  ];

  const brands = [
    { value: '', label: 'All Brands' },
    { value: 'Liquedd', label: 'Liquedd' }
  ];

  const sizes = [
    { value: '', label: 'All Sizes' },
    { value: '250ml', label: '250ml' },
    { value: '500ml', label: '500ml' },
    { value: '750ml', label: '750ml' },
    { value: '1L', label: '1L' }
  ];

  const priceRanges = [
    { value: '', label: 'All Prices' },
    { value: '0-3', label: '$0 - $3' },
    { value: '3-5', label: '$3 - $5' },
    { value: '5-10', label: '$5 - $10' },
    { value: '10+', label: '$10+' }
  ];

  // Filter and sort products using useMemo
  const filteredProducts = useMemo(() => {
    let filtered = allProducts.filter(product => {
      if (filters.category && product.category !== filters.category) return false;
      if (filters.brand && product.brand !== filters.brand) return false;
      if (filters.size && product.size !== filters.size) return false;
      
      if (filters.priceRange) {
        const [min, max] = filters.priceRange.split('-').map(Number);
        if (max) {
          if (product.price < min || product.price > max) return false;
        } else {
          if (product.price < min) return false;
        }
      }
      
      return true;
    });

    // Sort products
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'name':
          return a.name.localeCompare(b.name);
        case 'price-low':
          return a.price - b.price;
        case 'price-high':
          return b.price - a.price;
        case 'category':
          return a.category.localeCompare(b.category);
        default:
          return 0;
      }
    });

    return filtered;
  }, [filters, sortBy, allProducts]);

  const handleFilterChange = (filterType, value) => {
    setFilters(prev => ({
      ...prev,
      [filterType]: value
    }));

    // Update URL search params
    const newSearchParams = new URLSearchParams(searchParams);
    if (value) {
      newSearchParams.set(filterType, value);
    } else {
      newSearchParams.delete(filterType);
    }
    setSearchParams(newSearchParams);
  };

  const clearFilters = () => {
    setFilters({
      category: '',
      brand: '',
      size: '',
      priceRange: ''
    });
    setSearchParams({});
  };

  const formatCategoryName = (category) => {
    return category.split('-').map(word => 
      word.charAt(0).toUpperCase() + word.slice(1)
    ).join(' ');
  };

  return (
    <div className="products">
      {/* Hero Section */}
      <section className="products-hero">
        <div className="container">
          <h1>Our Products</h1>
          <p>Discover our complete range of premium beverages</p>
        </div>
      </section>

      <section className="products-content section">
        <div className="container">
          <div className="products-layout">
            {/* Filters Sidebar */}
            <aside className="filters-sidebar">
              <div className="filters-header">
                <h3>Filters</h3>
                <button onClick={clearFilters} className="clear-filters">
                  Clear All
                </button>
              </div>

              <div className="filter-group">
                <label>Category</label>
                <select 
                  value={filters.category} 
                  onChange={(e) => handleFilterChange('category', e.target.value)}
                >
                  {categories.map(cat => (
                    <option key={cat.value} value={cat.value}>
                      {cat.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="filter-group">
                <label>Brand</label>
                <select 
                  value={filters.brand} 
                  onChange={(e) => handleFilterChange('brand', e.target.value)}
                >
                  {brands.map(brand => (
                    <option key={brand.value} value={brand.value}>
                      {brand.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="filter-group">
                <label>Size</label>
                <select 
                  value={filters.size} 
                  onChange={(e) => handleFilterChange('size', e.target.value)}
                >
                  {sizes.map(size => (
                    <option key={size.value} value={size.value}>
                      {size.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="filter-group">
                <label>Price Range</label>
                <select 
                  value={filters.priceRange} 
                  onChange={(e) => handleFilterChange('priceRange', e.target.value)}
                >
                  {priceRanges.map(range => (
                    <option key={range.value} value={range.value}>
                      {range.label}
                    </option>
                  ))}
                </select>
              </div>
            </aside>

            {/* Products Main Content */}
            <main className="products-main">
              {/* Sort and Results Info */}
              <div className="products-header">
                <div className="results-info">
                  <p>Showing {filteredProducts.length} of {allProducts.length} products</p>
                </div>
                
                <div className="sort-options">
                  <label>Sort by:</label>
                  <select 
                    value={sortBy} 
                    onChange={(e) => setSortBy(e.target.value)}
                  >
                    <option value="name">Name</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="category">Category</option>
                  </select>
                </div>
              </div>

              {/* Products Grid */}
              <div className="products-grid">
                {filteredProducts.length === 0 ? (
                  <div className="no-products">
                    <p>No products found matching your criteria.</p>
                    <button onClick={clearFilters} className="btn btn-primary">
                      Clear Filters
                    </button>
                  </div>
                ) : (
                  filteredProducts.map(product => (
                    <div key={product.id} className="product-card card">
                      {product.featured && <div className="featured-badge">Featured</div>}
                      
                      <div className="product-image">
                        <img src={product.image} alt={product.name} />
                        <div className="product-overlay">
                          <button className="btn btn-primary">View Details</button>
                        </div>
                      </div>
                      
                      <div className="product-info">
                        <div className="product-category">
                          {formatCategoryName(product.category)}
                        </div>
                        <h3 className="product-name">{product.name}</h3>
                        <p className="product-description">{product.description}</p>
                        
                        <div className="product-details">
                          <div className="product-brand">
                            <strong>Brand:</strong> {product.brand}
                          </div>
                          <div className="product-size">
                            <strong>Size:</strong> {product.size}
                          </div>
                        </div>
                        
                        <div className="product-footer">
                          <div className="product-price">${product.price}</div>
                          <button className="btn btn-secondary">Add to Cart</button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </main>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Products;