"use client"; // Permite la interactividad

import { useState } from "react";
// Eliminamos la importación de Image para que no cargue el logo de Next
import { Cliente } from "@/types/tarjeta";
import { Tarjeta } from "@/components/Tarjeta";
import { Formulario } from "@/components/Formulario";

export default function Home() {
  const [datosCliente, setDatosCliente] = useState<Cliente>({
    nombre: "",
    apellido: "",
    tipoTarjeta: "estandar",
    montoCredito: 500,
    aceptaHistorial: false,
    genero: "",
    telefono: "",
    email: "",
    curp: "",
    rfc: "",
  });

  return (
    // Cambiamos bg-zinc-50 por bg-black para oscuridad total
    <div className="flex flex-col lg:flex-row min-h-screen bg-black font-sans text-white">
      
      {/* SECCIÓN IZQUIERDA: Tarjeta (Fondo oscuro sutil) */}
      <aside className="lg:w-1/2 w-full flex items-center justify-center p-8 bg-zinc-900/20 lg:sticky lg:top-0 lg:h-screen border-r border-zinc-800/50">
        <div className="flex flex-col items-center gap-8 w-full">
          
          {/* ELIMINADO: Aquí estaba el componente <Image /> con el logo de Next */}
          
          <Tarjeta info={datosCliente} />
          
          <div className="text-center">
            <p className="text-xs font-bold text-zinc-500 uppercase tracking-[0.3em]">
              Preview Mode
            </p>
          </div>
        </div>
      </aside>

      {/* SECCIÓN DERECHA: Formulario (Fondo negro puro) */}
      <main className="lg:w-1/2 w-full p-8 md:p-16 lg:p-20 bg-black">
        <div className="max-w-xl mx-auto">
          <header className="mb-10 border-l-4 border-blue-600 pl-6">
            <h1 className="text-3xl font-black tracking-tighter text-white uppercase">
              Portal Bancario
            </h1>
            <p className="mt-1 text-sm text-zinc-500 font-mono">
              Sistemas Computacionales | Práctica T1-1
            </p>
          </header>

          {/* Formulario */}
          <Formulario 
            datos={datosCliente} 
            setDatos={setDatosCliente} 
          />

          <footer className="mt-16 pt-8 border-t border-zinc-900">
            <p className="text-[10px] text-zinc-600 text-center uppercase tracking-widest">
              Ing. Josmar - Octavo Semestre - 2026
            </p>
          </footer>
        </div>
      </main>
    </div>
  );
}