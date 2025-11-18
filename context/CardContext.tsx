'use client';

import React, { createContext, useContext, useState, type ReactNode } from 'react';

// 1️⃣ Define the type of a cart item
export interface CartItem {
  id: string | number;
  name: string;
  price: number;
  qty: number;
  image: string;
}

// 2️⃣ Define the shape of your context
export type AppContextState = {
  userName: string | null;
  setUserName: (name: string | null) => void;
  addToCart: (item: any) => void;
  removeItem: (id: any) => void;
  isSidebarOpen: boolean;
  toggleSidebar: () => void;
  cartItems: any[];
  incrementQty: (id: any) => void;
  decrementQty: (id: any) => void;
  getTotal: () => number;
  getTax: () => number;
  getSubtotal: () => number;
};



// 3️⃣ Create context
const AppContext = createContext<AppContextState | undefined>(undefined);

// 4️⃣ Provider props
type AppContextProviderProps = {
  children: ReactNode;
};

// 5️⃣ Provider component
export const CartProvider: React.FC<AppContextProviderProps> = ({ children }) => {
  const [userName, setUserName] = useState<string | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]); // ✅ typed
  // Calculate total (sum of all items)
  const getTotal = () => {
    return cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);
  };

  // Calculate tax (10% of total)
  const getTax = () => {
    const total = getTotal();
    return total * 0.1;
  };

  // Calculate subtotal (total + tax)
  const getSubtotal = () => {
    return getTotal() + getTax();
  };

  // Add to cart
  const addToCart = (item: CartItem) => {
    setCartItems((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      if (existing) {
        return prev.map((i) =>
          i.id === item.id ? { ...i, qty: i.qty + 1 } : i
        );
      } else {
        return [...prev, { ...item, qty: 1 }];
      }
    });
  };
  const incrementQty = (id: string) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, qty: item.qty + 1 } : item
      )
    );
  };

  const decrementQty = (id: string) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id && item.qty > 1
          ? { ...item, qty: item.qty - 1 }
          : item
      )
    );
  };


  // Remove from cart
  const removeItem = (id: string | number) => {
    setCartItems((prev) => prev.filter((i) => i.id !== id));
  };

  const toggleSidebar = () => setIsSidebarOpen((prev) => !prev);

  const value: AppContextState = {
    userName,
    setUserName,
    isSidebarOpen,
    toggleSidebar,
    addToCart,
    cartItems,
    removeItem,
    incrementQty,
    decrementQty,
    getTotal,
    getTax,
    getSubtotal,
  };



  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

// 6️⃣ Custom hook to safely use the context
export const useCartContext = (): AppContextState => {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useCartContext must be used within CartProvider');
  }
  return ctx;
};
