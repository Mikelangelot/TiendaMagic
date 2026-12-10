import React from 'react';
import { View, Text, FlatList, TouchableOpacity } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useCart } from '../context/CartContext';
import { carritoStyles as styles } from '../styles/carrito.styles';

interface CarritoProps {
  onVolver: () => void;
}

export default function CarritoScreen({ onVolver }: CarritoProps) {
  const { items, totalPrecio } = useCart();

  return (
    <View style={styles.container}>
      <View style={styles.cabecera}>
        <TouchableOpacity onPress={onVolver}>
          <Text style={styles.volver}>← Volver</Text>
        </TouchableOpacity>
        <Text style={styles.titulo}>Tu Carrito</Text>
      </View>

      <FlatList
        data={items}
        keyExtractor={(item) => item.carta.id}
        renderItem={({ item }) => (
          <View style={styles.fila}>
            <View style={styles.infoItem}>
              <Text style={styles.nombre}>{item.carta.nombre} (x{item.cantidad})</Text>
              <Text style={styles.precio}>{(item.carta.precio * item.cantidad).toFixed(2)} €</Text>
            </View>
          </View>
        )}
      />

      {items.length > 0 && (
        <View style={styles.footer}>
          <Text style={styles.total}>Total: {totalPrecio.toFixed(2)} €</Text>
        </View>
      )}
      <StatusBar style="light" />
    </View>
  );
}