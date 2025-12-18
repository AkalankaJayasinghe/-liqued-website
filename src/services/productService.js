// Product service for API calls (mock implementation for now)
class ProductService {
  constructor() {
    this.baseURL = '/api';
    // Mock data for development
    this.mockProducts = [
      {
        id: 1,
        name: "Liquedd Premium Cola",
        category: "Soft Drinks",
        brand: "Liquedd",
        size: "500ml",
        price: 2.99,
        description: "Our signature cola with a perfect blend of natural flavors and refreshing taste.",
        image: "/images/products/cola-500ml.jpg",
        featured: true,
        inStock: true
      },
      {
        id: 2,
        name: "Tropical Fruit Punch",
        category: "Fruit Drinks",
        brand: "Liquedd",
        size: "1L",
        price: 4.99,
        description: "A vibrant mix of tropical fruits creating the perfect summer refreshment.",
        image: "/images/products/tropical-punch-1l.jpg",
        featured: true,
        inStock: true
      },
      {
        id: 3,
        name: "Energy Boost Original",
        category: "Energy Drinks",
        brand: "Liquedd Energy",
        size: "250ml",
        price: 3.49,
        description: "Natural energy boost with vitamins and minerals to keep you going.",
        image: "/images/products/energy-original-250ml.jpg",
        featured: false,
        inStock: true
      },
      {
        id: 4,
        name: "Sparkling Water Lemon",
        category: "Sparkling Water",
        brand: "Liquedd Pure",
        size: "500ml",
        price: 1.99,
        description: "Pure sparkling water with a hint of natural lemon flavor.",
        image: "/images/products/sparkling-lemon-500ml.jpg",
        featured: true,
        inStock: true
      },
      {
        id: 5,
        name: "Orange Juice Fresh",
        category: "Fruit Drinks",
        brand: "Liquedd Fresh",
        size: "1L",
        price: 5.99,
        description: "100% pure orange juice, freshly squeezed with no added sugar.",
        image: "/images/products/orange-juice-1l.jpg",
        featured: false,
        inStock: true
      },
      {
        id: 6,
        name: "Iced Tea Peach",
        category: "Tea",
        brand: "Liquedd Tea",
        size: "500ml",
        price: 2.79,
        description: "Refreshing iced tea with natural peach flavor and green tea benefits.",
        image: "/images/products/iced-tea-peach-500ml.jpg",
        featured: true,
        inStock: false
      }
    ];

    this.mockCategories = [
      { id: 1, name: "Soft Drinks", count: 8 },
      { id: 2, name: "Fruit Drinks", count: 12 },
      { id: 3, name: "Energy Drinks", count: 6 },
      { id: 4, name: "Sparkling Water", count: 4 },
      { id: 5, name: "Tea", count: 5 }
    ];

    this.mockBrands = [
      { id: 1, name: "Liquedd", count: 15 },
      { id: 2, name: "Liquedd Energy", count: 6 },
      { id: 3, name: "Liquedd Pure", count: 8 },
      { id: 4, name: "Liquedd Fresh", count: 4 },
      { id: 5, name: "Liquedd Tea", count: 5 }
    ];

    this.mockSizes = ["250ml", "500ml", "750ml", "1L", "1.5L"];
  }

  // Simulate API delay
  async delay(ms = 500) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  // Filter products based on provided filters
  filterProducts(products, filters) {
    return products.filter(product => {
      if (filters.category && product.category !== filters.category) return false;
      if (filters.brand && product.brand !== filters.brand) return false;
      if (filters.size && product.size !== filters.size) return false;
      if (filters.minPrice && product.price < parseFloat(filters.minPrice)) return false;
      if (filters.maxPrice && product.price > parseFloat(filters.maxPrice)) return false;
      if (filters.search) {
        const searchLower = filters.search.toLowerCase();
        return product.name.toLowerCase().includes(searchLower) ||
               product.description.toLowerCase().includes(searchLower) ||
               product.brand.toLowerCase().includes(searchLower);
      }
      return true;
    });
  }

  // Get all products with optional filtering
  async getProducts(filters = {}) {
    await this.delay();
    
    try {
      // In production, this would be a real API call
      // const response = await fetch(`${this.baseURL}/products`, {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(filters)
      // });
      // return await response.json();

      // Mock implementation
      let products = [...this.mockProducts];
      
      if (Object.keys(filters).some(key => filters[key])) {
        products = this.filterProducts(products, filters);
      }
      
      return products;
    } catch (error) {
      throw new Error('Failed to fetch products: ' + error.message);
    }
  }

  // Get featured products
  async getFeaturedProducts(limit = 6) {
    await this.delay(300);
    
    try {
      // In production: await fetch(`${this.baseURL}/products/featured?limit=${limit}`)
      return this.mockProducts.filter(product => product.featured).slice(0, limit);
    } catch (error) {
      throw new Error('Failed to fetch featured products: ' + error.message);
    }
  }

  // Get product by ID
  async getProductById(id) {
    await this.delay(200);
    
    try {
      // In production: await fetch(`${this.baseURL}/products/${id}`)
      const product = this.mockProducts.find(p => p.id === parseInt(id));
      if (!product) {
        throw new Error('Product not found');
      }
      return product;
    } catch (error) {
      throw new Error('Failed to fetch product: ' + error.message);
    }
  }

  // Get all categories
  async getCategories() {
    await this.delay(200);
    
    try {
      // In production: await fetch(`${this.baseURL}/categories`)
      return this.mockCategories;
    } catch (error) {
      throw new Error('Failed to fetch categories: ' + error.message);
    }
  }

  // Get all brands
  async getBrands() {
    await this.delay(200);
    
    try {
      // In production: await fetch(`${this.baseURL}/brands`)
      return this.mockBrands;
    } catch (error) {
      throw new Error('Failed to fetch brands: ' + error.message);
    }
  }

  // Get available sizes
  async getSizes() {
    await this.delay(100);
    
    try {
      // In production: await fetch(`${this.baseURL}/sizes`)
      return this.mockSizes;
    } catch (error) {
      throw new Error('Failed to fetch sizes: ' + error.message);
    }
  }

  // Search products
  async searchProducts(query, filters = {}) {
    await this.delay(400);
    
    try {
      // In production: await fetch(`${this.baseURL}/products/search`, { ... })
      const searchFilters = { ...filters, search: query };
      return this.filterProducts(this.mockProducts, searchFilters);
    } catch (error) {
      throw new Error('Failed to search products: ' + error.message);
    }
  }
}

// Create and export a singleton instance
export const productService = new ProductService();
export default ProductService;