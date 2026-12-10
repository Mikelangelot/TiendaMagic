import { StyleSheet } from 'react-native';
import { theme } from './theme';

export const tiendaStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
    paddingTop: 50,
  },
  lista: {
    padding: theme.spacing.md,
    gap: 12,
  },
});