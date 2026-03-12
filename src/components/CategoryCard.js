
import React, { useState } from 'react';

function CategoryCard({ emoji, name, count, onClick }) {
  const [isFlipping, setIsFlipping] = useState(false);

  const handleClick = () => {
    setIsFlipping(true);
    setTimeout(() => {
      onClick();
      setIsFlipping(false);
    }, 600);
  };

  return (
    <button className={`category-card ${isFlipping ? 'flipping' : ''}`} onClick={handleClick}>
      <div className="card-front">
        <div className="card-emoji">{emoji}</div>
        <div className="card-name">{name}</div>
        <div className="card-count">{count} items</div>
      </div>
      <div className="card-back">
        <div className="card-loading">✨</div>
        <div className="card-text">Drawing...</div>
      </div>
    </button>
  );
}

export default CategoryCard;