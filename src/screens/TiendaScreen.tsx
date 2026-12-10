import React from 'react';
import { View, FlatList, Alert } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { obtenerTodasLasCartas } from '../data/cartasService';
import { CartaMagic } from '../types/carta';
import Header from '../components/Header';
import CartaItem from '../components/CartaItem';
import { tiendaStyles as styles } from '../styles/tienda.styles';

export default function TiendaScreen() {
  const cartas = obtenerTodasLasCartas();

  const manejarSeleccion = (carta: CartaMagic) => {
    Alert.alert(carta.nombre, carta.descripcion);
  };

  const manejarCompraTemporal = (carta: CartaMagic) => {
    Alert.alert('Carrito', `Has seleccionado: ${carta.nombre}`);
  };

  return (
    <View style={styles.container}>
      <Header titulo="Tienda Magic" subtitulo="Catálogo de cartas sueltas" />
      <FlatList
        data={cartas}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.lista}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <CartaItem
            carta={item}
            onPress={manejarSeleccion}
            onAdd={manejarCompraTemporal}
          />
        )}
      />
      <StatusBar style="light" />
    </View>
  );
}