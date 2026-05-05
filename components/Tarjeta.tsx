import React from 'react';
import { Cliente, rangosCredito } from '../types/tarjeta';

interface TarjetaProps {
  info: Cliente;
}

export const Tarjeta: React.FC<TarjetaProps> = ({ info }) => {
  
  // 1. Colores de fondo según el tipo (Rojo, Dorado, Plateado)
  const obtenerClaseFondo = () => {
    switch (info.tipoTarjeta) {
      case 'gold': 
        return 'bg-gradient-to-br from-yellow-400 via-yellow-600 to-yellow-500 shadow-[0_0_25px_rgba(202,138,4,0.4)]';
      case 'platino': 
        return 'bg-gradient-to-br from-gray-300 via-gray-100 to-yellow-200 border-2 border-yellow-400 shadow-[0_0_25px_rgba(255,255,255,0.2)]';
      default: 
        return 'bg-gradient-to-br from-red-500 to-red-700 shadow-[0_0_25px_rgba(220,38,38,0.4)]';
    }
  };

  const colorTexto = info.tipoTarjeta === 'platino' ? 'text-zinc-800' : 'text-white';
  
  // Lógica para ajustar tamaño de fuente si el nombre es muy largo
  const nombreCompleto = `${info.nombre} ${info.apellido}`.trim();
  const esNombreMuyLargo = nombreCompleto.length > 20;

  return (
    // Quitamos el bg-gray-100 para que se integre al fondo oscuro de la página
    <div className="flex items-center justify-center p-4">
      
      <div className={`relative w-96 h-56 rounded-3xl p-7 transition-all duration-700 ${obtenerClaseFondo()} ${colorTexto} shadow-2xl overflow-hidden flex flex-col justify-between`}>
        
        {/* Header: Logo y Tipo de Tarjeta */}
        <div className="flex justify-between items-start">
          <div className="flex items-center gap-2">
            <div className={`w-9 h-9 rounded-full border-2 flex items-center justify-center font-black ${info.tipoTarjeta === 'platino' ? 'border-zinc-800' : 'border-white'}`}>
              
              <img 
               src="/assets/logobank.png"  // Ruta desde la carpeta public
              alt="Logo del banco"
              className="w-7 h-7 rounded-full object-cover"
            />

            </div>
            <h2 className="font-bold tracking-widest uppercase text-sm">Banco X</h2>
          </div>
          <div className="text-[9px] uppercase font-mono opacity-80 bg-black/10 px-2 py-1 rounded">
            Credit Card
          </div>
        </div>

        {/* Chip y decoración central */}
        <div className="w-12 h-9 bg-gradient-to-r from-yellow-200 to-yellow-400 rounded-lg shadow-inner opacity-90" />

        {/* Sección del Nombre (CORREGIDO PARA NOMBRES LARGOS) */}
        <div className="z-10">
          <p className="text-[9px] uppercase tracking-widest opacity-70 mb-1">Titular de la tarjeta</p>
          <h3 className={`
            font-bold uppercase leading-tight break-words
            ${esNombreMuyLargo ? 'text-lg' : 'text-2xl'}
          `}>
            {nombreCompleto || "NOMBRE DEL TITULAR"}
          </h3>
        </div>

        {/* Footer: Número oculto y Monto */}
        <div className="flex justify-between items-end">
          <p className="font-mono text-sm tracking-widest opacity-60">**** 4512</p>
          <div className="text-right">
            <p className="text-[9px] uppercase opacity-70">Límite</p>
            <p className="text-xl font-black">
              {info.tipoTarjeta === 'platino' 
                ? rangosCredito.platino.texto 
                : `$${info.montoCredito.toLocaleString()}`}
            </p>
          </div>
        </div>

        {/* Brillo decorativo */}
        <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rotate-45 translate-x-20 -translate-y-20 pointer-events-none" />
      </div>
    </div>
  );
}