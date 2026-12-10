import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { CartaMagic } from '../types/carta';
import { cartaItemStyles as styles } from '../styles/cartaItem.styles';

interface CartaItemProps {
  carta: CartaMagic;
  onPress: (carta: CartaMagic) => void;
  onAdd: (carta: CartaMagic) => void;
}

export default function CartaItem({ carta, onPress, onAdd }: CartaItemProps) {
  return (
    <TouchableOpacity
      style={[styles.card, { borderLeftColor: carta.colorMana }]}
      onPress={() => onPress(carta)}
      activeOpacity={0.8}
    >
      <Image source={carta.imagen} style={styles.miniatura} />
      <View style={styles.info}>
        <Text style={styles.nombre}>{carta.nombre}</Text>
        <Text style={styles.detalle}>{carta.edicion} • {carta.rareza}</Text>
        <Text style={styles.precio}>{carta.precio.toFixed(2)} €</Text>
      </View>
      <TouchableOpacity
        style={styles.botonAdd}
        onPress={() => onAdd(carta)}
        activeOpacity={0.7}
      >
        <Text style={styles.textoAdd}>+ Añadir</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );
}