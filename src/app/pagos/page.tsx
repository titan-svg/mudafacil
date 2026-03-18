'use client';

import { useState } from 'react';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import { TruckIcon, CreditCardIcon, ArrowLeftIcon, CheckCircleIcon, ClockIcon, DownloadIcon, PlusIcon } from '@/components/ui/Icons';
import { payments, formatPrice, formatDate } from '@/data/mockData';

export default function PagosPage() {
  const [showAddCard, setShowAddCard] = useState(false);

  const statusLabels: Record<string, string> = {
    completed: 'Pagado',
    pending: 'Pendiente',
    failed: 'Fallido',
  };

  const statusColors: Record<string, string> = {
    completed: 'bg-emerald-100 text-emerald-700',
    pending: 'bg-amber-100 text-amber-700',
    failed: 'bg-red-100 text-red-700',
  };

  const totalPaid = payments.filter(p => p.status === 'completed').reduce((sum, p) => sum + p.amount, 0);
  const totalPending = payments.filter(p => p.status === 'pending').reduce((sum, p) => sum + p.amount, 0);

  return (
    <div className="min-h-screen bg-slate-50">
      <nav className="bg-white shadow-sm">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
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

      <div className="max-w-5xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold text-slate-900 mb-6">Pagos</h1>

        {/* Summary Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="card p-6">
            <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center mb-4">
              <CheckCircleIcon className="w-6 h-6 text-emerald-600" />
            </div>
            <div className="text-2xl font-bold text-slate-900 mb-1">{formatPrice(totalPaid)}</div>
            <div className="text-slate-500">Total Pagado</div>
          </div>
          <div className="card p-6">
            <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center mb-4">
              <ClockIcon className="w-6 h-6 text-amber-600" />
            </div>
            <div className="text-2xl font-bold text-slate-900 mb-1">{formatPrice(totalPending)}</div>
            <div className="text-slate-500">Pendiente de Pago</div>
          </div>
          <div className="card p-6">
            <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
              <CreditCardIcon className="w-6 h-6 text-primary" />
            </div>
            <div className="text-2xl font-bold text-slate-900 mb-1">{payments.length}</div>
            <div className="text-slate-500">Transacciones</div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Payment Methods */}
          <div className="lg:col-span-1">
            <div className="card p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="font-semibold text-slate-900">Métodos de Pago</h2>
                <button onClick={() => setShowAddCard(!showAddCard)} className="text-primary hover:text-primary/80">
                  <PlusIcon className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-3">
                <div className="bg-gradient-primary rounded-xl p-4 text-white">
                  <div className="flex justify-between items-start mb-8">
                    <CreditCardIcon className="w-8 h-8" />
                    <span className="text-sm opacity-80">Visa</span>
                  </div>
                  <div className="text-lg tracking-wider mb-2">•••• •••• •••• 4532</div>
                  <div className="flex justify-between text-sm">
                    <span>Juan García</span>
                    <span>12/28</span>
                  </div>
                </div>

                <div className="border-2 border-dashed border-slate-200 rounded-xl p-4 text-center text-slate-400 hover:border-primary hover:text-primary cursor-pointer transition-colors">
                  <PlusIcon className="w-6 h-6 mx-auto mb-1" />
                  <span className="text-sm">Añadir tarjeta</span>
                </div>
              </div>

              {showAddCard && (
                <div className="mt-6 pt-6 border-t border-slate-200">
                  <h3 className="font-medium text-slate-900 mb-4">Nueva Tarjeta</h3>
                  <div className="space-y-3">
                    <input type="text" placeholder="Número de tarjeta" className="input-field" />
                    <div className="grid grid-cols-2 gap-3">
                      <input type="text" placeholder="MM/AA" className="input-field" />
                      <input type="text" placeholder="CVC" className="input-field" />
                    </div>
                    <input type="text" placeholder="Nombre del titular" className="input-field" />
                    <Button className="w-full">Guardar Tarjeta</Button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Payment History */}
          <div className="lg:col-span-2">
            <div className="card p-6">
              <h2 className="font-semibold text-slate-900 mb-4">Historial de Pagos</h2>
              <div className="space-y-4">
                {payments.map((payment) => (
                  <div key={payment.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
                    <div className="flex items-center gap-4">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${payment.status === 'completed' ? 'bg-emerald-100' : payment.status === 'pending' ? 'bg-amber-100' : 'bg-red-100'}`}>
                        {payment.status === 'completed' ? (
                          <CheckCircleIcon className="w-5 h-5 text-emerald-600" />
                        ) : (
                          <ClockIcon className="w-5 h-5 text-amber-600" />
                        )}
                      </div>
                      <div>
                        <div className="font-medium text-slate-900">Mudanza #{payment.movingId}</div>
                        <div className="text-sm text-slate-500">{formatDate(payment.timestamp)} • {payment.method}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-slate-900">{formatPrice(payment.amount)}</div>
                      <span className={`badge ${statusColors[payment.status]}`}>{statusLabels[payment.status]}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-6 border-t border-slate-200 flex justify-between items-center">
                <span className="text-slate-500">Mostrando {payments.length} transacciones</span>
                <Button variant="ghost" size="sm">
                  <DownloadIcon className="w-4 h-4" />
                  Exportar
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
