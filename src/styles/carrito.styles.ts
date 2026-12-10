import { StyleSheet } from 'react-native';
import { theme } from './theme';

export const carritoStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
    paddingTop: 50,
    paddingHorizontal: theme.spacing.md,
  },
  cabecera: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.spacing.lg,
    gap: 15,
  },
  volver: {
    color: theme.colors.primary,
    fontSize: 16,
    fontWeight: 'bold',
  },
  titulo: {
    color: theme.colors.text,
    fontSize: 22,
    fontWeight: 'bold',
  },
  fila: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: theme.colors.surface,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
    marginBottom: 10,
  },
  infoItem: {
    flex: 1,
  },
  nombre: {
    color: theme.colors.text,
    fontWeight: 'bold',
    fontSize: 16,
  },
  precio: {
    color: theme.colors.primary,
    marginTop: 4,
    fontWeight: 'bold',
  },
  controlesCantidad: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  botonCantidad: {
    backgroundColor: theme.colors.border,
    width: 30,
    height: 30,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textoCantidad: {
    color: theme.colors.text,
    fontWeight: 'bold',
    fontSize: 16,
  },
  eliminar: {
    color: theme.colors.danger,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  footer: {
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
    paddingVertical: theme.spacing.lg,
  },
  total: {
    color: theme.colors.text,
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  botonComprar: {
    backgroundColor: theme.colors.primary,
    padding: 15,
    borderRadius: theme.borderRadius.md,
    alignItems: 'center',
  },
  textoComprar: {
    color: theme.colors.background,
    fontWeight: 'bold',
    fontSize: 16,
  },
  vacio: {
    color: theme.colors.textSecondary,
    textAlign: 'center',
    marginTop: 60,
    fontSize: 16,
  },
});