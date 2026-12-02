import React, { createContext, useContext, useEffect, useState } from 'react';
import { loadItems, saveItems } from './storage';

// Holds the item list for all screens and saves every change to the phone.
const ItemsContext = createContext(null);

export function ItemsProvider({ children }) {
  const [items, setItems] = useState([]);
  const [loaded, setLoaded] = useState(false);

  // Load saved items once when the app starts.
  useEffect(() => {
    loadItems()
      .then(setItems)
      .finally(() => setLoaded(true));
  }, []);

  const update = (next) => {
    setItems(next);
    saveItems(next);
  };

  const addItem = (item) =>
    update([...items, { ...item, id: Date.now().toString() }]);
  const editItem = (item) => update(items.map((i) => (i.id === item.id ? item : i)));
  const deleteItem = (id) => update(items.filter((i) => i.id !== id));

  return (
    <ItemsContext.Provider value={{ items, loaded, addItem, editItem, deleteItem }}>
      {children}
    </ItemsContext.Provider>
  );
}

export const useItems = () => useContext(ItemsContext);
