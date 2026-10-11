import React from 'react';
import Header from './components/Header';
import Flower from './components/Flower';
import './App.css';

function App() {
  const flowersList = [
    { id: 1, flowerName: "שושן צחור", petalColor: "white", centerColor: "yellow" },
    { id: 2, flowerName: "כלנית", petalColor: "red", centerColor: "black" },
    { id: 3, flowerName: "חרצית", petalColor: "yellow", centerColor: "orange" },
    { id: 4, flowerName: "סחלב", petalColor: "purple", centerColor: "pink" }
  ];

  return (
    <div className="App">
      <Header />
      <main>
        {flowersList.map((flower) => (
          <Flower 
            key={flower.id} 
            flowerName={flower.flowerName} 
            petalColor={flower.petalColor} 
            centerColor={flower.centerColor} 
          />
        ))}
      </main>
    </div>
  );
}

export default App;