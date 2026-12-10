import { StyleSheet } from 'react-native';
import { theme } from './theme';

export const cartaItemStyles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    borderLeftWidth: 5,
    elevation: 3,
  },
  miniatura: {
    width: 55,
    height: 75,
    borderRadius: theme.borderRadius.sm,
    marginRight: theme.spacing.md,
  },
  info: {
    flex: 1,
    paddingRight: theme.spacing.sm,
  },
  nombre: {
    color: theme.colors.text,
    fontSize: 16,
    fontWeight: 'bold',
  },
  detalle: {
    color: theme.colors.textSecondary,
    fontSize: 12,
    marginTop: 2,
  },
  precio: {
    color: theme.colors.primary,
    fontSize: 15,
    fontWeight: 'bold',
    marginTop: 6,
  },
  botonAdd: {
    backgroundColor: theme.colors.primary,
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: theme.borderRadius.sm,
  },
  textoAdd: {
    color: theme.colors.background,
    fontWeight: 'bold',
    fontSize: 13,
  },
});