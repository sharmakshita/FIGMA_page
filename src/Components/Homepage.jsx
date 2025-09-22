import React, { useState } from 'react';
import './Homepage.css';
import shoe from './shoe.png';
import FilterPanel from './Filterpanel';
import Sidebar from './Sidebar';
import Footer from './Footer';

const Homepage = () => {
  const allProducts = [ { id: 1, name: 'Nike Air Max', category: 'Shoes', brand: 'Nike', price: 120, discount: 10, color: 'blue', image: 'https://via.placeholder.com/150' },   { id: 2, name: 'Adidas Running Shoes', category: 'Shoes', brand: 'Adidas', price: 150, discount: 15, color: 'red', image:'https://via.placeholder.com/150'  },   { id: 3, name: 'Puma Sport Shoes', category: 'Shoes', brand: 'Puma', price: 100, discount: 5, color: 'black', image: 'https://via.placeholder.com/150' },   { id: 4, name: 'Leather Bag', category: 'Bags', brand: 'Nike', price: 80, discount: 20, color: 'yellow', image: 'https://via.placeholder.com/150' },   { id: 5, name: 'Designer Belt', category: 'Belts', brand: 'Adidas', price: 50, discount: 10, color: 'magenta', image: 'https://via.placeholder.com/150' },   { id: 6, name: 'Nike Sweatshirt', category: 'Clothing', brand: 'Nike', price: 55, discount: 5, color: 'lightgray', image: 'https://via.placeholder.com/150' },   { id: 7, name: 'Adidas T-shirt', category: 'Clothing', brand: 'Adidas', price: 45, discount: 15, color: 'blue', image: 'https://via.placeholder.com/150' },   { id: 8, name: 'Puma Hoodie', category: 'Clothing', brand: 'Puma', price: 70, discount: 10, color: 'red', image: 'https://via.placeholder.com/150' },   { id: 9, name: 'Adidas Backpack', category: 'Bags', brand: 'Adidas', price: 65, discount: 12, color: 'black', image: 'https://via.placeholder.com/150' },   { id: 10, name: 'Nike Cap', category: 'Accessories', brand: 'Nike', price: 30, discount: 25, color: 'yellow', image: 'https://via.placeholder.com/150' },   { id: 11, name: 'Puma Watch', category: 'Accessories', brand: 'Puma', price: 40, discount: 20, color: 'magenta', image: 'https://via.placeholder.com/150' },   { id: 12, name: 'Adidas Socks', category: 'Clothing', brand: 'Adidas', price: 15, discount: 10, color: 'lightgray', image: 'https://via.placeholder.com/150' },   { id: 13, name: 'Nike Running Shorts', category: 'Clothing', brand: 'Nike', price: 35, discount: 8, color: 'blue', image: 'https://via.placeholder.com/150' },   { id: 14, name: 'Adidas Gym Bag', category: 'Bags', brand: 'Adidas', price: 75, discount: 5, color: 'red', image: 'https://via.placeholder.com/150' },   { id: 15, name: 'Puma Sunglasses', category: 'Accessories', brand: 'Puma', price: 50, discount: 15, color: 'black', image: 'https://via.placeholder.com/150' },   { id: 16, name: 'Puma Cap', category: 'Accessories', brand: 'Puma', price: 150, discount: 10, color: 'black', image: 'https://via.placeholder.com/150' },   { id: 17, name: 'Under Armour Shoes', category: 'Shoes', brand: 'Under Armour', price: 50, discount: 15, color: 'black', image: 'https://via.placeholder.com/150' },   { id: 18, name: 'Adidas Backpack', category: 'Bag', brand: 'Adidas', price: 70, discount: 15, color: 'black', image: 'https://via.placeholder.com/150' },   { id: 19, name: 'Puma Sunglasses', category: 'Accessories', brand: 'Puma', price: 50, discount: 75, color: 'black', image: 'https://via.placeholder.com/150' },   { id: 20, name: 'Puma Sunglasses', category: 'Accessories', brand: 'Puma', price: 75, discount: 15, color: 'Blue', image: 'https://via.placeholder.com/150' },   { id: 21, name: 'Puma Shorts', category: 'Shoes', brand: 'Puma', price: 50, discount: 85, color: 'Pink', image: 'https://via.placeholder.com/150' },   { id: 22, name: 'Puma Sunglasses', category: 'Accessories', brand: 'Adidas', price: 599, discount: 15, color: 'black', image: 'https://via.placeholder.com/150' },   { id: 23, name: 'Adidas Sunglasses', category: 'Accessories', brand: 'Puma', price: 50, discount: 11, color: 'Yellow', image: 'https://via.placeholder.com/150' },   { id: 24, name: 'Nike Sunglasses', category: 'Accessories', brand: 'Nike', price: 90, discount: 85, color: 'Red', image: 'https://via.placeholder.com/150' } ];

  const [filters, setFilters] = useState({
    searchQuery: '',
    category: '',
    brand: '',
    color: '',
    minPrice: 0,
    maxPrice: 500,
    sortBy: 'Name',
    sortOrder: 'asc',
  });

  const handleFilterChange = (newFilters) => {
    setFilters(prevFilters => ({
      ...prevFilters,
      ...newFilters,
    }));
  };

  const filteredProducts = allProducts
    .filter((product) => {
      return (
        (filters.category ? product.category === filters.category : true) &&
        (filters.brand ? product.brand === filters.brand : true) &&
        (filters.color ? product.color === filters.color : true) &&
        (product.price >= filters.minPrice && product.price <= filters.maxPrice) &&
        (product.name.toLowerCase().includes(filters.searchQuery.toLowerCase()))
      );
    })
    .sort((a, b) => {
      if (filters.sortBy === 'Name') {
        if (filters.sortOrder === 'asc') return a.name.localeCompare(b.name);
        return b.name.localeCompare(a.name);
      } else if (filters.sortBy === 'Price') {
        if (filters.sortOrder === 'asc') return a.price - b.price;
        return b.price - a.price;
      }
      return 0;
    });

  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 8;

  const currentProducts = filteredProducts.slice(
    (currentPage - 1) * productsPerPage,
    currentPage * productsPerPage
  );

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  return (
    <div className="main-layout">
      <Sidebar onFilterChange={handleFilterChange} />
      <div className="right-side">
        <section className="hero-banner">
          <div className="hero-container">
            <div className="hero-content">
              <h1>Fashion Collection</h1>
              <p>Browse the latest fashion products for you!</p>
              <a href="#" className="hero-shop-now">SHOP NOW</a>
            </div>
            <div className="hero-image-container">
              <img src={shoe} alt="Fashion" className="hero-product-image" />
            </div>
          </div>
        </section>

        <div className="filter-panel-wrapper">
          <FilterPanel onFilterChange={handleFilterChange} />
        </div>

        <div className="product-list-wrapper">
          <div className="product-list">
            {currentProducts.map((product) => (
              <div key={product.id} className="product-card">
                <div className="product-image-placeholder">
                  <img src={product.image} alt={product.name} className="product-image" />
                </div>
                <h3 className="product-name">{product.name}</h3>
                <div className="product-price">
                  <span className="price">${product.price.toFixed(2)}</span>
                  <span className="original-price">${product.originalPrice}</span>
                </div>
                <div className="discount">{product.discount}% Off</div>
              </div>
            ))}
          </div>

          <div className="pagination">
            {[1, 2, 3].map((page) => (
              <button
                key={page}
                onClick={() => handlePageChange(page)}
                className={currentPage === page ? 'active' : ''}
              >
                {page}
              </button>
            ))}
          </div>
        </div>
        <Footer />
      </div>
    </div>
  );
};

export default Homepage;
