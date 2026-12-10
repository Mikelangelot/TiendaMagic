import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { useCart } from '../context/CartContext';
import { theme } from '../styles/theme';

interface CartButtonProps {
  onPress: () => void;
}

export default function CartButton({ onPress }: CartButtonProps) {
  const { totalItems } = useCart();

  return (
    <TouchableOpacity style={styles.boton} onPress={onPress} activeOpacity={0.8}>
      <Text style={styles.texto}>🛒 ({totalItems})</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  boton: {
    backgroundColor: theme.colors.primary,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: theme.borderRadius.round,
  },
  texto: {
    color: theme.colors.background,
    fontWeight: 'bold',
    fontSize: 14,
  },
});