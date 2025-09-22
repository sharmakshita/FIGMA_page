import React, { useState, useEffect } from "react";
import "./Sidebar.css";

function Sidebar({ onFilterChange }) {
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedBrand, setSelectedBrand] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(500);

  const categories = ['Shoes', 'Clothing', 'Bags', 'Accessories', 'Belts'];
  const brands = ['Nike', 'Adidas', 'Puma', 'Reebok', 'Under Armour'];
  const colors = ['blue', 'red', 'black', 'yellow', 'magenta'];

  useEffect(() => {
    onFilterChange({
      category: selectedCategory,
      brand: selectedBrand,
      color: selectedColor,
      minPrice,
      maxPrice
    });
  }, [selectedCategory, selectedBrand, selectedColor, minPrice, maxPrice, onFilterChange]);

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
  };

  const handleBrandChange = (brand) => {
    setSelectedBrand(brand);
  };

  const handleColorChange = (color) => {
    setSelectedColor(color);
  };

  const handlePriceChange = () => {
    onFilterChange({ minPrice, maxPrice });
  };

  const clearFilters = () => {
    setSelectedCategory("");
    setSelectedBrand("");
    setSelectedColor("");
    setMinPrice(0);
    setMaxPrice(500);
  };

  return (
    <div className="sidebar">
      <div className="section">
        <h3>Categories</h3>
        <ul>
          {categories.map((category) => (
            <li
              key={category}
              onClick={() => handleCategoryChange(category)}
              className={selectedCategory === category ? 'active' : ''}
            >
              {category}
            </li>
          ))}
        </ul>
      </div>

      <div className="section">
        <h3>Brands</h3>
        <ul>
          {brands.map((brand) => (
            <li
              key={brand}
              onClick={() => handleBrandChange(brand)}
              className={selectedBrand === brand ? 'active' : ''}
            >
              {brand}
            </li>
          ))}
        </ul>
      </div>

      <div className="section">
        <h3>Colors</h3>
        <div className="colors">
          {colors.map((color) => (
            <div
              key={color}
              className={`color-circle ${color} ${selectedColor === color ? 'selected' : ''}`}
              onClick={() => handleColorChange(color)}
            ></div>
          ))}
        </div>
      </div>

      <div className="section">
        <h3>Price Range</h3>
        <p>${minPrice} - ${maxPrice}</p>
        <div className="price-range">
          <input
            type="range"
            min="0"
            max="500"
            value={minPrice}
            onChange={(e) => {
              setMinPrice(Number(e.target.value));
              handlePriceChange();
            }}
          />
          <input
            type="range"
            min="0"
            max="500"
            value={maxPrice}
            onChange={(e) => {
              setMaxPrice(Number(e.target.value));
              handlePriceChange();
            }}
          />
        </div>
      </div>

      <button className="clear-filters" onClick={clearFilters}>
        Clear Filters
      </button>
    </div>
  );
}

export default Sidebar;
