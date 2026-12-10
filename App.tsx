import React, { useState, useEffect } from 'react';
import SplashScreen from './src/screens/SplashScreen';
import TiendaScreen from './src/screens/TiendaScreen';

export default function App() {
  const [cargandoSplash, setCargandoSplash] = useState<boolean>(true);

  useEffect(() => {
    const temporizador = setTimeout(() => {
      setCargandoSplash(false);
    }, 3000);

    return () => clearTimeout(temporizador);
  }, []);

  if (cargandoSplash) {
    return <SplashScreen />;
  }

  return <TiendaScreen />;
}