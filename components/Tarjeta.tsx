import React from 'react';
import { Cliente, rangosCredito } from '../types/tarjeta';

interface TarjetaProps {
  info: Cliente;
}

export const Tarjeta: React.FC<TarjetaProps> = ({ info }) => {
  
  // 1. Colores de fondo originales
  const obtenerClaseFondo = () => {
    switch (info.tipoTarjeta) {
      case 'gold': 
        return 'bg-gradient-to-br from-yellow-400 via-yellow-600 to-yellow-500';
      case 'platino': 
        return 'bg-gradient-to-br from-gray-300 via-gray-100 to-yellow-200 border-2 border-yellow-400';
      default: 
        return 'bg-gradient-to-br from-red-500 to-red-700';
    }
  };

  const colorTexto = info.tipoTarjeta === 'platino' ? 'text-zinc-800' : 'text-white';
  
  // 2. Lógica de ajuste de fuente para el nombre (Anti-choque)
  const nombreCompleto = `${info.nombre} ${info.apellido}`.trim() || "NOMBRE DEL TITULAR";
  const getTamanoNombre = () => {
    if (nombreCompleto.length > 25) return 'text-lg';
    if (nombreCompleto.length > 18) return 'text-xl';
    return 'text-3xl';
  };

  // 3. Borde neón degradado según género
  const getNeonBorderGradient = () => {
    switch (info.genero) {
      case 'hombre': 
        return `before:bg-gradient-to-r before:from-blue-500 before:via-cyan-400 before:to-blue-600 
                after:bg-gradient-to-r after:from-blue-500 after:via-cyan-400 after:to-blue-600`;
      case 'mujer': 
        return `before:bg-gradient-to-r before:from-pink-500 before:via-rose-400 before:to-fuchsia-600 
                after:bg-gradient-to-r after:from-pink-500 after:via-rose-400 after:to-fuchsia-600`;
      case 'otro': 
        return `before:bg-gradient-to-r before:from-white before:via-gray-300 before:to-white 
                after:bg-gradient-to-r after:from-white after:via-gray-300 after:to-white`;
      default: 
        return `before:bg-gradient-to-r before:from-gray-400 before:via-gray-300 before:to-gray-400 
                after:bg-gradient-to-r after:from-gray-400 after:via-gray-300 after:to-gray-400`;
    }
  };

  // 4. Shadow degradado neón
  const getNeonShadow = () => {
    switch (info.genero) {
      case 'hombre':
        return 'shadow-[0_0_20px_rgba(59,130,246,0.5),0_0_40px_rgba(6,182,212,0.3),0_0_60px_rgba(59,130,246,0.2)]';
      case 'mujer':
        return 'shadow-[0_0_20px_rgba(236,72,153,0.5),0_0_40px_rgba(244,114,182,0.3),0_0_60px_rgba(236,72,153,0.2)]';
      case 'otro':
        return 'shadow-[0_0_20px_rgba(255,255,255,0.5),0_0_40px_rgba(255,255,255,0.3),0_0_60px_rgba(255,255,255,0.2)]';
      default:
        return 'shadow-[0_20px_50px_rgba(0,0,0,0.5)]';
    }
  };

  // 5. Variación para platino con borde dorado degradado
  const getPlatinoBorder = () => {
    if (info.tipoTarjeta === 'platino') {
      return 'before:bg-gradient-to-r before:from-yellow-400 before:via-amber-300 before:to-yellow-500 after:bg-gradient-to-r after:from-yellow-400 after:via-amber-300 after:to-yellow-500 shadow-[0_0_20px_rgba(234,179,8,0.5),0_0_40px_rgba(234,179,8,0.3)]';
    }
    return getNeonBorderGradient();
  };

  return (
    <div className="flex items-center justify-center p-12">
      
      <div className={`
        relative w-[540px] h-[310px] rounded-[3.5rem] p-10 
        transition-all duration-700 ease-in-out
        ${obtenerClaseFondo()} ${colorTexto}
        flex flex-col justify-between overflow-hidden
        group
        // Borde neón animado con pseudo-elementos
        before:content-[''] before:absolute before:-inset-[3px] 
        before:rounded-[3.7rem] before:p-[3px] before:-z-10
        before:animate-neon-border before:opacity-100
        
        after:content-[''] after:absolute after:-inset-[6px] 
        after:rounded-[3.9rem] after:p-[6px] after:-z-20
        after:animate-neon-border-slow after:opacity-70
        
        ${getPlatinoBorder()}
        ${getNeonShadow()}
      `}>
        
        {/* Efecto Shimmer (Brillo al pasar el mouse) */}
        <div className="absolute top-0 -left-[100%] w-full h-full bg-gradient-to-r from-transparent via-white/30 to-transparent group-hover:left-[100%] transition-all duration-[1.5s] pointer-events-none" />

        {/* HEADER: Banco y Tipo de Tarjeta */}
        <div className="relative z-10 flex justify-between items-start">
          <div className="flex items-center gap-4">
            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center border-2 shadow-inner bg-white/10 ${info.tipoTarjeta === 'platino' ? 'border-zinc-800/20' : 'border-white/40'}`}>
              <img src="/assets/logobank.png" alt="Logo" className="w-10 h-10 object-contain" />
            </div>
            <div className="flex flex-col">
              <h2 className="font-black tracking-tighter uppercase text-2xl italic leading-none">BRAZZINO</h2>
              <span className="text-[11px] font-black tracking-[4px] uppercase opacity-80 mt-1">
                {info.tipoTarjeta}
              </span>
            </div>
          </div>
          <div className="text-[10px] font-bold tracking-[2px] uppercase opacity-70 bg-black/5 px-4 py-1.5 rounded-full backdrop-blur-md">
            Credit Card
          </div>
        </div>

        {/* MIDDLE: CHIP REALISTA Y NOMBRE */}
        <div className="relative z-10 flex items-center gap-10">
          {/* Chip Premium */}
          <div className="relative w-20 h-14 bg-gradient-to-br from-amber-200 via-amber-400 to-amber-600 rounded-xl shadow-xl overflow-hidden border border-black/20">
            <div className="absolute inset-0 grid grid-cols-3 opacity-40">
              <div className="border-r border-b border-black/40"></div>
              <div className="border-r border-b border-black/40"></div>
              <div className="border-b border-black/40"></div>
              <div className="border-r border-black/40"></div>
              <div className="border-r border-black/40"></div>
              <div></div>
            </div>
            <div className="absolute top-0 left-0 w-full h-1/2 bg-white/20 skew-y-[-10deg]"></div>
          </div>
          
          <div className="flex flex-col flex-1">
            <span className="text-[10px] uppercase tracking-[4px] opacity-60 font-bold mb-1">Titular Autorizado</span>
            <h3 className={`font-black uppercase leading-none tracking-tighter drop-shadow-sm transition-all duration-300 ${getTamanoNombre()}`}>
              {nombreCompleto}
            </h3>
          </div>
        </div>

        {/* FOOTER: NÚMERO, EXP Y LÍMITE */}
        <div className="relative z-10 flex justify-between items-end pt-6 border-t border-black/10">
          <div className="space-y-3">
            <p className="font-mono text-2xl tracking-[5px] opacity-80 drop-shadow-md italic">
              ••••  ••••  ••••  <span className="text-lg not-italic opacity-100 font-bold">4512</span>
            </p>
            <div className="flex flex-col">
              <span className="text-[8px] uppercase font-bold opacity-50">Exp. Date</span>
              <span className="font-mono text-sm tracking-widest font-bold">12 / 29</span>
            </div>
          </div>
          
          <div className="text-right">
            <p className="text-[10px] uppercase font-bold opacity-60 tracking-[2px]">Límite de Crédito</p>
            <p className="text-3xl font-black tracking-tighter drop-shadow-sm">
              {info.tipoTarjeta === 'platino' 
                ? rangosCredito.platino.texto 
                : `$${info.montoCredito.toLocaleString()}`}
            </p>
          </div>
        </div>

        {/* Decoración de fondo */}
        <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-white/10 rounded-full blur-[100px] pointer-events-none" />
      </div>

      <style jsx>{`
        @keyframes neon-border {
          0%, 100% { 
            opacity: 1;
            filter: blur(0px);
          }
          50% { 
            opacity: 0.8;
            filter: blur(1px);
          }
        }
        
        @keyframes neon-border-slow {
          0%, 100% { 
            opacity: 0.7;
            filter: blur(2px);
          }
          50% { 
            opacity: 0.5;
            filter: blur(4px);
          }
        }
        
        @keyframes pulse-glow {
          0%, 100% { 
            filter: brightness(1) contrast(1.1); 
            transform: scale(1); 
          }
          50% { 
            filter: brightness(1.15) contrast(1.2); 
            transform: scale(1.005);
          }
        }
        
        .animate-neon-border {
          animation: neon-border 3s infinite ease-in-out;
        }
        
        .animate-neon-border-slow {
          animation: neon-border-slow 4s infinite ease-in-out;
        }
        
        .animate-pulse-glow {
          animation: pulse-glow 3s infinite ease-in-out;
        }
      `}</style>
    </div>
  );
};