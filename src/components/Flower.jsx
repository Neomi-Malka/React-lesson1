import React from 'react';
import './Flower.css';

function Flower({ 
  flowerName = "פרח כללי", 
  petalColor = "pink", 
  centerColor = "yellow" 
}) {
  
  // פונקציה שתופעל בעת לחיצה על הפרח
  const handleClick = () => {
    alert(`אני פרח מסוג ${flowerName}`);
  };

  return (
    <div className="flower-card" onClick={handleClick}>
      <h2>שם הפרח: {flowerName}</h2>
      <p style={{ color: petalColor }}>צבע כותרת הפרח: {petalColor}</p>
      <p style={{ color: centerColor, backgroundColor: '#333', padding: '5px' }}>
        צבע העלה המרכזי: {centerColor}
      </p>
    </div>
  );
}

export default Flower;