import React, { useState } from 'react';
import { View, TextInput, ScrollView, TouchableOpacity, Text, FlatList, Alert } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { buscarCartas } from '../data/cartasService';
import { CartaMagic, RarezaCarta } from '../types/carta';
import Header from '../components/Header';
import CartaItem from '../components/CartaItem';
import CartButton from '../components/CartButton';
import { tiendaStyles as styles } from '../styles/tienda.styles';

const RAREZAS: (RarezaCarta | 'Todas')[] = ['Todas', 'Común', 'Infrecuente', 'Rara', 'Mítica'];

interface TiendaProps {
  onVerDetalle: (carta: CartaMagic) => void;
  onAbrirCarrito: () => void;
}

export default function TiendaScreen({ onVerDetalle, onAbrirCarrito }: TiendaProps) {
  const [busqueda, setBusqueda] = useState<string>('');
  const [rareza, setRareza] = useState<RarezaCarta | 'Todas'>('Todas');

  const cartasFiltradas = buscarCartas(busqueda, rareza);

  const manejarCompraTemporal = (carta: CartaMagic) => {
    Alert.alert('Carrito', `Has seleccionado: ${carta.nombre}`);
  };

  return (
    <View style={styles.container}>
      <Header
        titulo="Tienda Magic"
        subtitulo="Catálogo de cartas sueltas"
        derecha={<CartButton onPress={onAbrirCarrito} />}
      />
      
      <View style={styles.controles}>
        <TextInput
          style={styles.inputBuscador}
          placeholder="Buscar carta por nombre..."
          placeholderTextColor="#a0a0b0"
          value={busqueda}
          onChangeText={setBusqueda}
        />

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filaFiltros}>
          {RAREZAS.map((item) => {
            const activo = rareza === item;
            return (
              <TouchableOpacity
                key={item}
                style={[styles.pillFiltro, activo && styles.pillActivo]}
                onPress={() => setRareza(item)}
              >
                <Text style={[styles.textoPill, activo && styles.textoPillActivo]}>{item}</Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      <FlatList
        data={cartasFiltradas}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.lista}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <CartaItem
            carta={item}
            onPress={onVerDetalle}
            onAdd={manejarCompraTemporal}
          />
        )}
      />
      <StatusBar style="light" />
    </View>
  );
}