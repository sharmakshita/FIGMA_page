import React, { useState } from 'react';
import './Navbar.css';
import { FaShoppingCart } from 'react-icons/fa';

const Navbar = ({ onCategorySelect }) => {
  const [activeCategory, setActiveCategory] = useState('');

  const categories = ['Home', 'Bags', 'Sneakers', 'Belts', 'Contact'];

  const handleCategoryClick = (category) => {
    setActiveCategory(category);
    onCategorySelect(category);  // Pass selected category to the parent
  };

  return (
    <header className="navbar">
      <div className="nav-left">
        <div className="logo">
          <div className="logo-icon">◆</div>
          <span className="logo-text">E-Comm</span>
        </div>
      </div>

      <div className="nav-center">
        <ul className="nav-links">
          {categories.map((category) => (
            <li
              key={category}
              onClick={() => handleCategoryClick(category)}
              className={activeCategory === category ? 'active' : ''}
            >
              {category.toUpperCase()}
            </li>
          ))}
        </ul>
      </div>

      <div className="nav-right">
        <FaShoppingCart className="cart-icon" />
        <span className="cart-text">Items $0.00</span>
      </div>
    </header>
  );
};

export default Navbar;
