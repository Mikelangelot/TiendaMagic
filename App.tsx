import React, { useState, useEffect } from 'react';
import { Alert } from 'react-native';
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

  if (pantalla === 'splash') {
    return <SplashScreen />;
  }

  if (pantalla === 'detalle' && cartaSeleccionada) {
    return (
      <DetalleScreen
        carta={cartaSeleccionada}
        onVolver={() => setPantalla('tienda')}
        onAdd={(carta) => Alert.alert('Carrito', `Añadida: ${carta.nombre}`)}
      />
    );
  }

  return (
    <TiendaScreen
      onVerDetalle={(carta) => {
        setCartaSeleccionada(carta);
        setPantalla('detalle');
      }}
    />
  );
}