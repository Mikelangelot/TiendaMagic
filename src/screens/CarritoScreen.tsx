import React from 'react';
import { View, Text, FlatList, TouchableOpacity, Alert } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useCart } from '../context/CartContext';
import { carritoStyles as styles } from '../styles/carrito.styles';

interface CarritoProps {
  onVolver: () => void;
}

export default function CarritoScreen({ onVolver }: CarritoProps) {
  const { items, cambiarCantidad, eliminarDelCarrito, vaciarCarrito, totalPrecio } = useCart();

  const finalizarCompra = () => {
    Alert.alert(
      '¡Pedido realizado!',
      `Tu pedido por valor de ${totalPrecio.toFixed(2)} € se ha procesado correctamente.`,
      [
        {
          text: 'Aceptar',
          onPress: () => {
            vaciarCarrito();
            onVolver();
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.cabecera}>
        <TouchableOpacity onPress={onVolver}>
          <Text style={styles.volver}>← Volver</Text>
        </TouchableOpacity>
        <Text style={styles.titulo}>Tu Carrito</Text>
      </View>

      <FlatList
      ListEmptyComponent={<Text style={styles.vacio}>Tu carrito está vacío</Text>}
        data={items}
        keyExtractor={(item) => item.carta.id}
        renderItem={({ item }) => (
          <View style={styles.fila}>
            <View style={styles.infoItem}>
              <Text style={styles.nombre}>{item.carta.nombre}</Text>
              <Text style={styles.precio}>{(item.carta.precio * item.cantidad).toFixed(2)} €</Text>
            </View>

            <View style={styles.controlesCantidad}>
              <TouchableOpacity
                style={styles.botonCantidad}
                onPress={() => cambiarCantidad(item.carta.id, -1)}
              >
                <Text style={styles.textoCantidad}>-</Text>
              </TouchableOpacity>

              <Text style={styles.textoCantidad}>{item.cantidad}</Text>

              <TouchableOpacity
                style={styles.botonCantidad}
                onPress={() => cambiarCantidad(item.carta.id, 1)}
              >
                <Text style={styles.textoCantidad}>+</Text>
              </TouchableOpacity>

              <TouchableOpacity onPress={() => eliminarDelCarrito(item.carta.id)}>
                <Text style={styles.eliminar}>✕</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />

      {items.length > 0 && (
        <View style={styles.footer}>
          <Text style={styles.total}>Total: {totalPrecio.toFixed(2)} €</Text>
          <TouchableOpacity style={styles.botonComprar} onPress={finalizarCompra}>
            <Text style={styles.textoComprar}>Finalizar compra</Text>
          </TouchableOpacity>
        </View>
      )}
      <StatusBar style="light" />
    </View>
  );
}