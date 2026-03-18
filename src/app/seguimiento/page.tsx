'use client';

import { useState } from 'react';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import { TruckIcon, LocationIcon, CalendarIcon, ClockIcon, ArrowLeftIcon, CheckCircleIcon, BoxIcon, PhoneIcon, StarIcon } from '@/components/ui/Icons';
import { movings, statusLabels, statusColors, formatPrice, formatDate } from '@/data/mockData';

export default function SeguimientoPage() {
  const [selectedMoving, setSelectedMoving] = useState(movings[0]);

  const timeline = [
    { status: 'confirmed', label: 'Solicitud Confirmada', date: '15 Mar 2026, 10:30', completed: true },
    { status: 'scheduled', label: 'Fecha Programada', date: '18 Mar 2026, 09:00', completed: true },
    { status: 'in_progress', label: 'Mudanza en Progreso', date: '18 Mar 2026, 09:15', completed: selectedMoving.status === 'in_progress' || selectedMoving.status === 'completed' },
    { status: 'completed', label: 'Entrega Completada', date: 'Pendiente', completed: selectedMoving.status === 'completed' },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      <nav className="bg-white shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/dashboard" className="flex items-center gap-2 text-slate-600 hover:text-primary">
            <ArrowLeftIcon className="w-5 h-5" />
            Volver al Panel
          </Link>
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
              <TruckIcon className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold"><span className="gradient-text">Muda</span><span className="text-secondary">Fácil</span></span>
          </Link>
          <div className="w-24"></div>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold text-slate-900 mb-6">Seguimiento de Mudanzas</h1>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Moving List */}
          <div className="lg:col-span-1 space-y-4">
            <h2 className="font-semibold text-slate-700 mb-3">Mis Mudanzas</h2>
            {movings.map((moving) => (
              <button
                key={moving.id}
                onClick={() => setSelectedMoving(moving)}
                className={`w-full text-left card p-4 transition-all ${selectedMoving.id === moving.id ? 'border-2 border-primary' : ''}`}
              >
                <div className="flex justify-between items-start mb-2">
                  <div className="flex items-center gap-2">
                    <LocationIcon className="w-4 h-4 text-slate-400" />
                    <span className="text-sm font-medium text-slate-900">{moving.origin.city} → {moving.destination.city}</span>
                  </div>
                  <span className={`badge ${statusColors[moving.status]}`}>{statusLabels[moving.status]}</span>
                </div>
                <div className="flex items-center gap-4 text-sm text-slate-500">
                  <span className="flex items-center gap-1">
                    <CalendarIcon className="w-4 h-4" />
                    {formatDate(moving.date)}
                  </span>
                </div>
              </button>
            ))}
          </div>

          {/* Moving Details */}
          <div className="lg:col-span-2">
            <div className="card p-6 mb-6">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h2 className="text-xl font-bold text-slate-900 mb-2">Mudanza #{selectedMoving.id}</h2>
                  <span className={`badge ${statusColors[selectedMoving.status]}`}>{statusLabels[selectedMoving.status]}</span>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold gradient-text">{formatPrice(selectedMoving.estimatedPrice)}</div>
                  <span className="text-sm text-slate-500">Precio Estimado</span>
                </div>
              </div>

              {/* Addresses */}
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div className="bg-slate-50 rounded-xl p-4">
                  <div className="text-sm font-medium text-slate-500 mb-2">Origen</div>
                  <div className="font-medium text-slate-900">{selectedMoving.origin.address}</div>
                  <div className="text-sm text-slate-600">{selectedMoving.origin.city}</div>
                  <div className="text-sm text-slate-500 mt-1">Planta {selectedMoving.origin.floor} {selectedMoving.origin.elevator ? '• Con ascensor' : '• Sin ascensor'}</div>
                </div>
                <div className="bg-slate-50 rounded-xl p-4">
                  <div className="text-sm font-medium text-slate-500 mb-2">Destino</div>
                  <div className="font-medium text-slate-900">{selectedMoving.destination.address}</div>
                  <div className="text-sm text-slate-600">{selectedMoving.destination.city}</div>
                  <div className="text-sm text-slate-500 mt-1">Planta {selectedMoving.destination.floor} {selectedMoving.destination.elevator ? '• Con ascensor' : '• Sin ascensor'}</div>
                </div>
              </div>

              {/* Date & Time */}
              <div className="flex flex-wrap gap-6 mb-6 pb-6 border-b border-slate-200">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
                    <CalendarIcon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <div className="text-sm text-slate-500">Fecha</div>
                    <div className="font-medium text-slate-900">{formatDate(selectedMoving.date)}</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
                    <ClockIcon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <div className="text-sm text-slate-500">Horario</div>
                    <div className="font-medium text-slate-900">{selectedMoving.timeSlot}</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
                    <BoxIcon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <div className="text-sm text-slate-500">Servicio</div>
                    <div className="font-medium text-slate-900 capitalize">{selectedMoving.serviceType}</div>
                  </div>
                </div>
              </div>

              {/* Provider Info */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center">
                    <TruckIcon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="font-medium text-slate-900">{selectedMoving.providerName}</div>
                    <div className="flex items-center gap-1 text-sm text-slate-500">
                      <StarIcon className="w-4 h-4 text-amber-400" />
                      4.8 (124 reseñas)
                    </div>
                  </div>
                </div>
                <Button variant="outline" size="sm">
                  <PhoneIcon className="w-4 h-4" />
                  Contactar
                </Button>
              </div>
            </div>

            {/* Timeline */}
            <div className="card p-6">
              <h3 className="font-semibold text-slate-900 mb-6">Estado de la Mudanza</h3>
              <div className="space-y-6">
                {timeline.map((step, i) => (
                  <div key={step.status} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${step.completed ? 'bg-primary text-white' : 'bg-slate-200 text-slate-400'}`}>
                        {step.completed ? <CheckCircleIcon className="w-5 h-5" /> : <span className="text-sm font-medium">{i + 1}</span>}
                      </div>
                      {i < timeline.length - 1 && (
                        <div className={`w-0.5 h-12 ${step.completed ? 'bg-primary' : 'bg-slate-200'}`}></div>
                      )}
                    </div>
                    <div className="pt-2">
                      <div className={`font-medium ${step.completed ? 'text-slate-900' : 'text-slate-400'}`}>{step.label}</div>
                      <div className="text-sm text-slate-500">{step.date}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
