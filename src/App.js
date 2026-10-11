import React from 'react';
import Header from './components/Header';
import Flower from './components/Flower';
import './App.css';

function App() {
  return (
    <div className="App">
      <Header />
      <main>
        {/* מופע מלא עם כל המאפיינים */}
        <Flower flowerName="שושן צחור" petalColor="white" centerColor="yellow" />

        {/* מופע נוסף עם שם וצבע עלי כותרת */}
        <Flower flowerName="כלנית" petalColor="red" />

        {/* מופע נוסף עם שם וצבע עלה מרכזי */}
        <Flower flowerName="חרצית" centerColor="orange" />

        {/* מופע נוסף עם מאפיין שם הפרח בלבד (ישמשו ערכי ברירת המחדל לצבעים) */}
        <Flower flowerName="סחלב" />
      </main>
    </div>
  );
}

export default App;
