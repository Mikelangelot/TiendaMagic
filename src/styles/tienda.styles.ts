import { StyleSheet } from 'react-native';
import { theme } from './theme';

export const tiendaStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
    paddingTop: 50,
  },
  controles: {
    paddingHorizontal: theme.spacing.md,
    paddingTop: theme.spacing.md,
    gap: 10,
  },
  inputBuscador: {
    backgroundColor: theme.colors.surface,
    color: theme.colors.text,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: theme.borderRadius.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    fontSize: 15,
  },
  filaFiltros: {
    flexDirection: 'row',
    gap: 8,
    paddingBottom: 4,
  },
  pillFiltro: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: theme.borderRadius.round,
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  pillActivo: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
  },
  textoPill: {
    color: theme.colors.textSecondary,
    fontSize: 12,
    fontWeight: 'bold',
  },
  textoPillActivo: {
    color: theme.colors.background,
  },
  lista: {
    padding: theme.spacing.md,
    gap: 12,
  },
});