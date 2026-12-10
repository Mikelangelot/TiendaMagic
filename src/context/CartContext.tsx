import React, { createContext, useContext, useState } from 'react';
import { CartaMagic, ItemCarrito } from '../types/carta';

interface CartContextType {
  items: ItemCarrito[];
  agregarAlCarrito: (carta: CartaMagic) => void;
  cambiarCantidad: (id: string, delta: number) => void;
  eliminarDelCarrito: (id: string) => void;
  vaciarCarrito: () => void;
  totalItems: number;
  totalPrecio: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<ItemCarrito[]>([]);

  const agregarAlCarrito = (carta: CartaMagic) => {
    setItems((prev) => {
      const existe = prev.find((i) => i.carta.id === carta.id);
      if (existe) {
        return prev.map((i) =>
          i.carta.id === carta.id ? { ...i, cantidad: i.cantidad + 1 } : i
        );
      }
      return [...prev, { carta, cantidad: 1 }];
    });
  };

  const cambiarCantidad = (id: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((i) => (i.carta.id === id ? { ...i, cantidad: i.cantidad + delta } : i))
        .filter((i) => i.cantidad > 0)
    );
  };

  const eliminarDelCarrito = (id: string) => {
    setItems((prev) => prev.filter((i) => i.carta.id !== id));
  };

  const vaciarCarrito = () => setItems([]);

  const totalItems = items.reduce((acc, i) => acc + i.cantidad, 0);
  const totalPrecio = items.reduce((acc, i) => acc + i.carta.precio * i.cantidad, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        agregarAlCarrito,
        cambiarCantidad,
        eliminarDelCarrito,
        vaciarCarrito,
        totalItems,
        totalPrecio,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart debe usarse dentro de un CartProvider');
  return ctx;
};