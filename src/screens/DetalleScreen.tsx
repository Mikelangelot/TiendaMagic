import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { CartaMagic } from '../types/carta';
import { detalleStyles as styles } from '../styles/detalle.styles';

interface DetalleProps {
  carta: CartaMagic;
  onVolver: () => void;
  onAdd: (carta: CartaMagic) => void;
}

export default function DetalleScreen({ carta, onVolver, onAdd }: DetalleProps) {
  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.botonVolver} onPress={onVolver}>
        <Text style={styles.textoVolver}>← Volver al catálogo</Text>
      </TouchableOpacity>

      <Image source={carta.imagen} style={styles.imagen} resizeMode="contain" />
      <Text style={styles.titulo}>{carta.nombre}</Text>
      <Text style={styles.subtitulo}>{carta.edicion} • {carta.rareza}</Text>

      <View style={[styles.cajaDescripcion, { borderLeftColor: carta.colorMana }]}>
        <Text style={styles.descripcion}>{carta.descripcion}</Text>
      </View>

      <Text style={styles.precio}>{carta.precio.toFixed(2)} €</Text>

      <TouchableOpacity style={styles.botonAdd} onPress={() => onAdd(carta)}>
        <Text style={styles.textoAdd}>+ Añadir al carrito</Text>
      </TouchableOpacity>
      <StatusBar style="light" />
    </View>
  );
}