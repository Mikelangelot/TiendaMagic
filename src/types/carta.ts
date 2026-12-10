export type RarezaCarta = 'Común' | 'Infrecuente' | 'Rara' | 'Mítica';

export interface CartaMagic {
  id: string;
  nombre: string;
  edicion: string;
  rareza: RarezaCarta;
  precio: number;
  descripcion: string;
  colorMana: string;
  imagen: any;
}

export interface ItemCarrito {
  carta: CartaMagic;
  cantidad: number;
}