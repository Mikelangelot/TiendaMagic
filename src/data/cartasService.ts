import { CATALOGO_CARTAS } from './catalogo';
import { CartaMagic, RarezaCarta } from '../types/carta';

export const obtenerTodasLasCartas = (): CartaMagic[] => {
  return CATALOGO_CARTAS;
};

export const buscarCartas = (
  textoBusqueda: string,
  rarezaSeleccionada: RarezaCarta | 'Todas'
): CartaMagic[] => {
  return CATALOGO_CARTAS.filter((carta) => {
    const coincideNombre = carta.nombre
      .toLowerCase()
      .includes(textoBusqueda.toLowerCase());

    const coincideRareza =
      rarezaSeleccionada === 'Todas' || carta.rareza === rarezaSeleccionada;

    return coincideNombre && coincideRareza;
  });
};
