import { useState } from 'react';
import Header from './components/Header';
import ItemList from './components/ItemList';
import Footer from './components/Footer';
import './App.css';

function App() {
  // Dummy local items
  const [items, setItems] = useState(['Apple', 'Banana', 'Orange']);

  return (
    <div className="app">
      <Header title="Local Item List Viewer" />
      <ItemList items={items} />
      <Footer />
    </div>
  );
}

export default App;
