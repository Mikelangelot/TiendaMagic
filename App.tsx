import React, { useState, useEffect } from 'react';
import { CartProvider } from './src/context/CartContext';
import { CartaMagic } from './src/types/carta';
import SplashScreen from './src/screens/SplashScreen';
import TiendaScreen from './src/screens/TiendaScreen';
import DetalleScreen from './src/screens/DetalleScreen';
import CarritoScreen from './src/screens/CarritoScreen';

export default function App() {
  const [pantalla, setPantalla] = useState<'splash' | 'tienda' | 'detalle' | 'carrito'>('splash');
  const [cartaSeleccionada, setCartaSeleccionada] = useState<CartaMagic | null>(null);

  useEffect(() => {
    const temporizador = setTimeout(() => {
      setPantalla('tienda');
    }, 3000);
    return () => clearTimeout(temporizador);
  }, []);

  return (
    <CartProvider>
      {pantalla === 'splash' && <SplashScreen />}

      {pantalla === 'detalle' && cartaSeleccionada && (
        <DetalleScreen
          carta={cartaSeleccionada}
          onVolver={() => setPantalla('tienda')}
        />
      )}

      {pantalla === 'carrito' && (
        <CarritoScreen onVolver={() => setPantalla('tienda')} />
      )}

      {pantalla === 'tienda' && (
        <TiendaScreen
          onAbrirCarrito={() => setPantalla('carrito')}
          onVerDetalle={(carta) => {
            setCartaSeleccionada(carta);
            setPantalla('detalle');
          }}
        />
      )}
    </CartProvider>
  );
}