// types/tarjeta.ts

// Interfaz principal del cliente
export interface Cliente {
  nombre: string;
  apellido: string;
  tipoTarjeta: 'estandar' | 'gold' | 'platino';
  montoCredito: number;
  aceptaHistorial: boolean;
  genero: 'hombre' | 'mujer' | 'otro' | '';
  telefono: string;
  email: string;
  curp: string;
  rfc: string;
}

// Tipo para el estado del formulario
export type FormularioState = Omit<Cliente, 'aceptaHistorial'> & {
  aceptaHistorial: boolean;
};

// Colores de tarjeta según tipo
export const coloresTarjeta = {
  estandar: 'rojo',
  gold: 'dorado',
  platino: 'plateado con reflejos dorados'
};

// Rangos de crédito
export const rangosCredito = {
  estandar: { min: 500, max: 25000 },
  gold: { min: 25000, max: 200000 },
  platino: { min: 0, max: 0, texto: 'SIN LIMITE' }
};