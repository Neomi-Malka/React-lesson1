import React from 'react';
import './Header.css';
import flowerImage from './image_1.jpg';

function Header() {
  return (
    <header className="header-container">
      <img src={flowerImage} alt="אייקון פרח לגינה" className="header-logo" />
      <h1>הגינה שלי</h1>
    </header>
  );
}

export default Header;