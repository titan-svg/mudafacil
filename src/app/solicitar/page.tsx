'use client';

import { useState } from 'react';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import { TruckIcon, LocationIcon, CalendarIcon, BoxIcon, ArrowRightIcon, ArrowLeftIcon, CheckCircleIcon, HomeIcon, BuildingIcon } from '@/components/ui/Icons';

export default function SolicitarPage() {
  const [step, setStep] = useState(1);

  return (
    <div className="min-h-screen bg-slate-50">
      <nav className="bg-white shadow-sm">
        <div className="max-w-5xl mx-auto px-4 py-4">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-primary rounded-xl flex items-center justify-center">
              <TruckIcon className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold">
              <span className="gradient-text">Muda</span>
              <span className="text-secondary">Fácil</span>
            </span>
          </Link>
        </div>
      </nav>

      <div className="max-w-3xl mx-auto px-4 py-12">
        {/* Steps */}
        <div className="flex items-center justify-center mb-12">
          {[
            { num: 1, label: 'Direcciones' },
            { num: 2, label: 'Detalles' },
            { num: 3, label: 'Fecha' },
            { num: 4, label: 'Confirmar' },
          ].map((s, i) => (
            <div key={s.num} className="flex items-center">
              <div className="flex flex-col items-center">
                <div className={`step-indicator ${step > s.num ? 'step-completed' : step === s.num ? 'step-active' : 'step-pending'}`}>
                  {step > s.num ? <CheckCircleIcon className="w-5 h-5" /> : s.num}
                </div>
                <span className={`text-xs mt-1 ${step >= s.num ? 'text-primary' : 'text-slate-400'}`}>{s.label}</span>
              </div>
              {i < 3 && <div className={`w-16 h-0.5 mx-2 ${step > s.num ? 'bg-primary' : 'bg-slate-200'}`} />}
            </div>
          ))}
        </div>

        <div className="card p-8">
          {/* Step 1: Addresses */}
          {step === 1 && (
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-6">¿De dónde a dónde?</h2>
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Dirección de Origen</label>
                  <div className="relative">
                    <LocationIcon className="w-5 h-5 text-slate-400 absolute left-3 top-3" />
                    <input type="text" placeholder="Calle, número, piso" className="input-field pl-10" />
                  </div>
                  <div className="grid grid-cols-2 gap-4 mt-3">
                    <input type="text" placeholder="Ciudad" className="input-field" />
                    <input type="text" placeholder="Código Postal" className="input-field" />
                  </div>
                  <div className="grid grid-cols-2 gap-4 mt-3">
                    <select className="input-field"><option>Planta</option><option>0</option><option>1</option><option>2</option><option>3+</option></select>
                    <label className="flex items-center gap-2"><input type="checkbox" className="w-4 h-4 text-primary" /><span className="text-sm text-slate-600">Tiene ascensor</span></label>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Dirección de Destino</label>
                  <div className="relative">
                    <LocationIcon className="w-5 h-5 text-slate-400 absolute left-3 top-3" />
                    <input type="text" placeholder="Calle, número, piso" className="input-field pl-10" />
                  </div>
                  <div className="grid grid-cols-2 gap-4 mt-3">
                    <input type="text" placeholder="Ciudad" className="input-field" />
                    <input type="text" placeholder="Código Postal" className="input-field" />
                  </div>
                  <div className="grid grid-cols-2 gap-4 mt-3">
                    <select className="input-field"><option>Planta</option><option>0</option><option>1</option><option>2</option><option>3+</option></select>
                    <label className="flex items-center gap-2"><input type="checkbox" className="w-4 h-4 text-primary" /><span className="text-sm text-slate-600">Tiene ascensor</span></label>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Details */}
          {step === 2 && (
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-6">¿Qué vas a mover?</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Tipo de Vivienda</label>
                  <div className="grid grid-cols-2 gap-4">
                    <button className="card p-4 text-center border-2 border-primary">
                      <HomeIcon className="w-8 h-8 text-primary mx-auto mb-2" />
                      <span className="font-medium">Casa / Piso</span>
                    </button>
                    <button className="card p-4 text-center">
                      <BuildingIcon className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                      <span className="text-slate-600">Oficina / Local</span>
                    </button>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Elementos a Transportar</label>
                  <textarea placeholder="Describe los muebles y objetos principales (ej: sofá 3 plazas, cama doble, 20 cajas...)" className="input-field h-32" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Servicio</label>
                  <select className="input-field">
                    <option value="basic">Básico - Solo transporte (desde 150€)</option>
                    <option value="standard">Estándar - Con empaque (desde 350€)</option>
                    <option value="premium">Premium - Servicio completo (desde 600€)</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Date */}
          {step === 3 && (
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-6">¿Cuándo quieres mudarte?</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Fecha</label>
                  <div className="relative">
                    <CalendarIcon className="w-5 h-5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input type="date" className="input-field pl-10" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Horario Preferido</label>
                  <div className="grid grid-cols-3 gap-4">
                    {['09:00 - 12:00', '12:00 - 15:00', '15:00 - 18:00'].map((t) => (
                      <button key={t} className="card p-4 text-center hover:border-primary">{t}</button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Notas Adicionales</label>
                  <textarea placeholder="Instrucciones especiales, objetos delicados, etc." className="input-field h-24" />
                </div>
              </div>
            </div>
          )}

          {/* Step 4: Confirm */}
          {step === 4 && (
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircleIcon className="w-10 h-10 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">¡Solicitud Lista!</h2>
              <p className="text-slate-500 mb-8">Tu presupuesto estimado es:</p>
              <div className="text-5xl font-bold gradient-text mb-8">450€ - 600€</div>
              <p className="text-slate-500 mb-8">Un proveedor te contactará pronto para confirmar los detalles.</p>
              <Link href="/dashboard">
                <Button size="lg">
                  Ver en Mi Panel
                  <ArrowRightIcon className="w-5 h-5" />
                </Button>
              </Link>
            </div>
          )}

          {/* Navigation */}
          {step < 4 && (
            <div className="flex justify-between mt-8 pt-6 border-t border-slate-200">
              <Button variant="ghost" onClick={() => setStep(Math.max(1, step - 1))} disabled={step === 1}>
                <ArrowLeftIcon className="w-4 h-4" />
                Anterior
              </Button>
              <Button onClick={() => setStep(Math.min(4, step + 1))}>
                {step === 3 ? 'Solicitar' : 'Siguiente'}
                <ArrowRightIcon className="w-4 h-4" />
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
