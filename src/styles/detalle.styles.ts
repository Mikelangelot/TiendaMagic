import { StyleSheet } from 'react-native';
import { theme } from './theme';

export const detalleStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
    paddingTop: 50,
    paddingHorizontal: theme.spacing.lg,
    alignItems: 'center',
  },
  botonVolver: {
    alignSelf: 'flex-start',
    marginBottom: theme.spacing.md,
  },
  textoVolver: {
    color: theme.colors.primary,
    fontSize: 16,
    fontWeight: 'bold',
  },
  imagen: {
    width: 220,
    height: 310,
    borderRadius: theme.borderRadius.lg,
    marginBottom: theme.spacing.lg,
  },
  titulo: {
    color: theme.colors.text,
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  subtitulo: {
    color: theme.colors.textSecondary,
    fontSize: 14,
    marginTop: 4,
  },
  cajaDescripcion: {
    backgroundColor: theme.colors.surface,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
    marginVertical: theme.spacing.lg,
    width: '100%',
    borderLeftWidth: 4,
  },
  descripcion: {
    color: theme.colors.text,
    fontSize: 15,
    lineHeight: 22,
  },
  precio: {
    color: theme.colors.primary,
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: theme.spacing.lg,
  },
  botonAdd: {
    backgroundColor: theme.colors.primary,
    paddingVertical: 14,
    paddingHorizontal: 32,
    borderRadius: theme.borderRadius.md,
    width: '100%',
    alignItems: 'center',
  },
  textoAdd: {
    color: theme.colors.background,
    fontWeight: 'bold',
    fontSize: 16,
  },
});