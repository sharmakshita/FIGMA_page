import React, { useState } from "react";
import { Grid, List } from "lucide-react";
import "./Filterpanel.css";

function Filterpanel({ onFilterChange }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("Name");
  const [sortOrder, setSortOrder] = useState("asc");

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
    onFilterChange({ searchQuery: e.target.value });
  };

  const handleSortChange = (e) => {
    setSortBy(e.target.value);
    onFilterChange({ sortBy: e.target.value, sortOrder });
  };

  const handleSortOrderChange = (e) => {
    setSortOrder(e.target.value);
    onFilterChange({ sortBy, sortOrder: e.target.value });
  };

  return (
    <div className="filter-panel">
      <div className="controls">
        <label className="control-label">
          <span>Search:</span>
          <input
            type="text"
            className="control-input"
            placeholder="Search by name"
            value={searchQuery}
            onChange={handleSearchChange}
          />
        </label>

        <label className="control-label">
          <span>Sort By:</span>
          <select
            className="control-select"
            value={sortBy}
            onChange={handleSortChange}
          >
            <option>Name</option>
            <option>Price</option>
          </select>
        </label>

        <label className="control-label">
          <span>Order:</span>
          <select
            className="control-select"
            value={sortOrder}
            onChange={handleSortOrderChange}
          >
            <option value="asc">Ascending</option>
            <option value="desc">Descending</option>
          </select>
        </label>
      </div>

      <div className="users-and-view">
        <div className="user-avatars">
          <img
            src="https://randomuser.me/api/portraits/women/44.jpg"
            className="avatar"
            alt="user1"
          />
          <img
            src="https://randomuser.me/api/portraits/men/32.jpg"
            className="avatar"
            alt="user2"
          />
          <img
            src="https://randomuser.me/api/portraits/women/68.jpg"
            className="avatar"
            alt="user3"
          />
        </div>

        <div className="view-buttons">
          <button className="grid-btn">
            <Grid size={20} />
          </button>
          <button className="list-btn">
            <List size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default Filterpanel;
