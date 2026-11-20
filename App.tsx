import React, { useState, useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { 
  StyleSheet, 
  Text, 
  View, 
  ImageBackground 
} from 'react-native';

export default function App() {
  // Estado para controlar si se está mostrando la pantalla de carga (true al iniciar)
  const [cargandoSplash, setCargandoSplash] = useState<boolean>(true);

  useEffect(() => {
    // Configura un temporizador de 3000 milisegundos (3 segundos)
    const temporizador = setTimeout(() => {
      setCargandoSplash(false); // Oculta la imagen y muestra la pantalla principal
    }, 3000);

    // Limpia el temporizador si el componente se desmonta antes de tiempo
    return () => clearTimeout(temporizador);
  }, []);

  // 1. Pantalla de entrada automática (se muestra durante 3 segundos)
  if (cargandoSplash) {
    return (
      <ImageBackground
        source={require('./assets/Splash.png.jpg')} // Asegúrate de que coincida con el nombre de tu archivo
        style={styles.fondoPortada}
        resizeMode="cover"
      >
        <StatusBar style="light" />
      </ImageBackground>
    );
  }

  // 2. Pantalla principal de la aplicación (aparece automáticamente después)
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Bienvenido a Tienda Magic</Text>
      <Text style={styles.subtitulo}>La aplicación ha cargado correctamente.</Text>
      <StatusBar style="light" />
    </View>
  );
}

const styles = StyleSheet.create({
  fondoPortada: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  container: {
    flex: 1,
    backgroundColor: '#1e1e24',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  titulo: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#d4af37', // Dorado acorde al estilo Magic
    marginBottom: 10,
  },
  subtitulo: {
    fontSize: 16,
    color: '#ffffff',
  },
});
