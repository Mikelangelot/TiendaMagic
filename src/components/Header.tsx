import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { theme } from '../styles/theme';

interface HeaderProps {
  titulo: string;
  subtitulo?: string;
  derecha?: React.ReactNode;
}

export default function Header({ titulo, subtitulo, derecha }: HeaderProps) {
  return (
    <View style={styles.cabecera}>
      <View>
        <Text style={styles.titulo}>{titulo}</Text>
        {subtitulo && <Text style={styles.subtitulo}>{subtitulo}</Text>}
      </View>
      {derecha && <View>{derecha}</View>}
    </View>
  );
}

const styles = StyleSheet.create({
  cabecera: {
    paddingHorizontal: theme.spacing.lg,
    paddingBottom: theme.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  titulo: {
    fontSize: 26,
    fontWeight: 'bold',
    color: theme.colors.primary,
  },
  subtitulo: {
    fontSize: 13,
    color: theme.colors.textSecondary,
    marginTop: 2,
  },
});