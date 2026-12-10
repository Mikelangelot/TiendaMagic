import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { ImageBackground } from 'react-native';
import { splashStyles as styles } from '../styles/splash.styles';

export default function SplashScreen() {
  return (
    <ImageBackground
      source={require('../../assets/Splash.png')}
      style={styles.fondo}
      resizeMode="cover"
    >
      <StatusBar style="light" />
    </ImageBackground>
  );
}