import React, { useState, useEffect } from 'react';
import { Alert } from 'react-native';
import { CartProvider } from './src/context/CartContext';
import { CartaMagic } from './src/types/carta';
import SplashScreen from './src/screens/SplashScreen';
import TiendaScreen from './src/screens/TiendaScreen';
import DetalleScreen from './src/screens/DetalleScreen';

export default function App() {
  const [pantalla, setPantalla] = useState<'splash' | 'tienda' | 'detalle'>('splash');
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
          onAdd={(carta) => Alert.alert('Carrito', `Añadida: ${carta.nombre}`)}
        />
      )}

      {pantalla === 'tienda' && (
        <TiendaScreen
          onAbrirCarrito={() => Alert.alert('Carrito', 'Abriendo carrito...')}
          onVerDetalle={(carta) => {
            setCartaSeleccionada(carta);
            setPantalla('detalle');
          }}
        />
      )}
    </CartProvider>
  );
}