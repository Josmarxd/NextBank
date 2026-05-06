"use client";
import React, { useState } from 'react';
import { Cliente, rangosCredito } from '../types/tarjeta';

interface FormularioProps {
  datos: Cliente;
  setDatos: React.Dispatch<React.SetStateAction<Cliente>>;
}

export const Formulario: React.FC<FormularioProps> = ({ datos, setDatos }) => {
  const [showModal, setShowModal] = useState(false);

  const handleTelefono = (e: React.ChangeEvent<HTMLInputElement>) => {
    const regex = /^[0-9]*$/;
    const valor = e.target.value;
    if (regex.test(valor) && valor.length <= 10) {
      setDatos({ ...datos, telefono: valor });
    }
  };

  const getSombraGenero = () => {
    if (datos.genero === 'hombre') return 'shadow-[0_0_20px_rgba(59,130,246,0.6)] border-blue-500 bg-blue-950/20';
    if (datos.genero === 'mujer') return 'shadow-[0_0_20px_rgba(236,72,153,0.6)] border-pink-500 bg-pink-950/20';
    if (datos.genero === 'otro') return 'shadow-[0_0_20px_rgba(255,255,255,0.3)] border-white bg-zinc-800';
    return 'border-zinc-700 bg-zinc-900';
  };

  const esTelefonoInvalido = datos.telefono.length > 0 && datos.telefono.length < 10;

  // Estilo común para todos los inputs
  const inputStyle = "w-full bg-zinc-900 border border-zinc-700 p-3 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 text-white placeholder-zinc-500 transition-all";

  return (
    <div className="space-y-6 bg-zinc-950 p-8 rounded-2xl shadow-2xl border border-zinc-800 text-white">
      <h2 className="text-2xl font-bold text-white border-b border-zinc-800 pb-4 tracking-tight">
        Registro de Solicitud
      </h2>

      {/* Nombre y Apellido */}
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1">
          <label className="text-xs font-semibold text-zinc-400 ml-1">NOMBRE</label>
          <input 
            type="text" placeholder="Ej. Josmar" className={inputStyle}
            value={datos.nombre} onChange={(e) => setDatos({...datos, nombre: e.target.value})}
          />
        </div>
        <div className="space-y-1">
          <label className="text-xs font-semibold text-zinc-400 ml-1">APELLIDO</label>
          <input 
            type="text" placeholder="Ej. Pérez" className={inputStyle}
            value={datos.apellido} onChange={(e) => setDatos({...datos, apellido: e.target.value})}
          />
        </div>
      </div>

      {/* Tipo de Tarjeta y Slider */}
      <div className="space-y-4">
        <label className="block text-sm font-semibold text-zinc-300">Tipo de Tarjeta</label>
        <select 
          className="w-full bg-zinc-900 border border-zinc-700 p-3 rounded-lg text-white cursor-pointer focus:ring-2 focus:ring-blue-500 outline-none"
          value={datos.tipoTarjeta}
          onChange={(e) => setDatos({...datos, tipoTarjeta: e.target.value as any, montoCredito: 500})}
        >
          <option value="estandar">Estándar</option>
          <option value="gold">Gold</option>
          <option value="platino">Platino</option>
        </select>

        {datos.tipoTarjeta !== 'platino' ? (
          <div className="space-y-3 p-4 bg-zinc-900 rounded-xl border border-zinc-800">
            <div className="flex justify-between text-sm">
              <span className="text-zinc-400">Monto deseado:</span>
              <span className="text-blue-400 font-bold text-lg">${datos.montoCredito.toLocaleString()}</span>
            </div>
            <input 
              type="range" 
              min={rangosCredito[datos.tipoTarjeta].min} 
              max={rangosCredito[datos.tipoTarjeta].max} 
              step="500"
              className="w-full h-2 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-blue-500"
              value={datos.montoCredito}
              onChange={(e) => setDatos({...datos, montoCredito: Number(e.target.value)})}
            />
          </div>
        ) : (
          <div className="p-4 bg-zinc-900/50 border border-dashed border-zinc-700 rounded-xl text-center">
            <p className="text-sm italic text-zinc-400">Beneficio Platino: Saldo Ilimitado</p>
          </div>
        )}
      </div>

      {/* Género con Sombras Requeridas */}
      <div className={`p-5 rounded-xl transition-all duration-500 border-2 ${getSombraGenero()}`}>
        <p className="text-sm font-bold mb-4 text-zinc-200">Seleccione su Género</p>
        <div className="flex flex-wrap gap-6">
          {['hombre', 'mujer', 'otro'].map((g) => (
            <label key={g} className="flex items-center gap-3 cursor-pointer group">
              <div className="relative flex items-center justify-center">
                <input 
                  type="radio" name="genero" checked={datos.genero === g}
                  className="w-5 h-5 appearance-none border-2 border-zinc-500 rounded-full checked:border-blue-500 transition-all cursor-pointer"
                  onChange={() => setDatos({...datos, genero: g as any})} 
                />
                {datos.genero === g && <div className="absolute w-2.5 h-2.5 bg-blue-500 rounded-full"></div>}
              </div>
              <span className="capitalize text-zinc-300 group-hover:text-white transition-colors">
                {g === 'otro' ? 'Otro/Prefiero no contestar' : g}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Teléfono con Validación Roja */}
      <div className="space-y-2">
        <label className={`text-xs font-bold transition-colors tracking-widest ${esTelefonoInvalido ? 'text-red-500' : 'text-zinc-500'}`}>
          NÚMERO DE TELÉFONO (10 DÍGITOS) {esTelefonoInvalido && "⚠️"}
        </label>
        <input 
          type="text" value={datos.telefono} onChange={handleTelefono}
          placeholder="Ej. 9811234567"
          className={`${inputStyle} ${esTelefonoInvalido ? 'border-red-600 text-red-500 bg-red-900/10' : ''}`}
        />
      </div>

      {/* Email, CURP, RFC */}
      <div className="space-y-4">
        <div className="space-y-1">
          <label className="text-xs font-semibold text-zinc-400 ml-1">E-MAIL</label>
          <input type="email" placeholder="correo@ejemplo.com" className={inputStyle}
                 onChange={(e) => setDatos({...datos, email: e.target.value})} />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-xs font-semibold text-zinc-400 ml-1">CURP</label>
            <input type="text" placeholder="XXXX000000XXXXXX00" className={`${inputStyle} uppercase`}
                   onChange={(e) => setDatos({...datos, curp: e.target.value})} />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-semibold text-zinc-400 ml-1">RFC</label>
            <input type="text" placeholder="XXXX000000XXX" className={`${inputStyle} uppercase`}
                   onChange={(e) => setDatos({...datos, rfc: e.target.value})} />
          </div>
        </div>
      </div>

      {/* Checkbox */}
      <div className="flex items-center gap-3 pt-6 border-t border-zinc-800">
        <div className="relative flex items-center">
          <input 
            type="checkbox" id="historial" 
            className="w-6 h-6 rounded border-zinc-700 bg-zinc-900 checked:bg-blue-600 transition-all cursor-pointer appearance-none border"
            checked={datos.aceptaHistorial}
            onChange={(e) => { if (e.target.checked) setShowModal(true); else setDatos({...datos, aceptaHistorial: false}); }}
          />
          {datos.aceptaHistorial && (
            <span className="absolute text-white text-xs left-1 pointer-events-none">✓</span>
          )}
        </div>
        <label htmlFor="historial" className="text-sm text-zinc-400 cursor-pointer hover:text-zinc-200 transition-colors">
          Autorizo al Banco NU BRAZZINO la consulta de mi historial crediticio
        </label>
      </div>

      {/* Modal - Se mantiene claro para legibilidad legal o puedes oscurecerlo también */}
      {showModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center z-50 p-4">
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl shadow-2xl max-w-lg w-full p-8">
            <h3 className="text-2xl font-bold text-white mb-4 italic">Contrato de Consulta Legal</h3>
            <div className="text-sm text-zinc-400 space-y-4 max-h-60 overflow-y-auto mb-8 pr-2 leading-relaxed">
              <p>Este documento autoriza legalmente a Banco X para realizar las investigaciones pertinentes...</p>
              <p>Se consultará el Buró de Crédito y Círculo de Crédito conforme a las leyes vigentes.</p>
            </div>
            <div className="flex gap-4">
              <button 
                onClick={() => { setShowModal(false); setDatos({...datos, aceptaHistorial: false}); }}
                className="flex-1 px-6 py-3 border border-zinc-700 text-zinc-300 rounded-xl hover:bg-zinc-800 transition-colors"
              >
                Declinar
              </button>
              <button 
                onClick={() => { setShowModal(false); setDatos({...datos, aceptaHistorial: true}); }}
                className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 font-bold shadow-lg shadow-blue-500/20 transition-all"
              >
                Autorizar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};