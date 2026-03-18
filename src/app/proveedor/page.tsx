'use client';

import { useState } from 'react';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import { TruckIcon, HomeIcon, PackageIcon, CalendarIcon, CreditCardIcon, SettingsIcon, LogOutIcon, StarIcon, CheckCircleIcon, ClockIcon, LocationIcon, ArrowRightIcon, UserIcon } from '@/components/ui/Icons';
import { formatPrice, formatDate } from '@/data/mockData';

export default function ProveedorPage() {
  const [activeTab, setActiveTab] = useState('pending');

  const navItems = [
    { href: '/proveedor', icon: HomeIcon, label: 'Dashboard', active: true },
    { href: '/proveedor', icon: PackageIcon, label: 'Solicitudes' },
    { href: '/proveedor', icon: CalendarIcon, label: 'Calendario' },
    { href: '/proveedor', icon: CreditCardIcon, label: 'Ingresos' },
    { href: '/proveedor', icon: SettingsIcon, label: 'Perfil' },
  ];

  const requests = [
    { id: 'SOL-001', origin: 'Madrid Centro', destination: 'Getafe', date: '2026-03-20', service: 'Estándar', price: 450, status: 'pending' },
    { id: 'SOL-002', origin: 'Alcobendas', destination: 'Madrid Sur', date: '2026-03-22', service: 'Premium', price: 780, status: 'pending' },
    { id: 'SOL-003', origin: 'Pozuelo', destination: 'Majadahonda', date: '2026-03-18', service: 'Básico', price: 280, status: 'accepted' },
    { id: 'SOL-004', origin: 'Leganés', destination: 'Móstoles', date: '2026-03-15', service: 'Estándar', price: 520, status: 'completed' },
  ];

  const stats = [
    { label: 'Solicitudes Pendientes', value: '5', color: 'bg-amber-500' },
    { label: 'Mudanzas Este Mes', value: '12', color: 'bg-primary' },
    { label: 'Ingresos Mes', value: '4.850€', color: 'bg-emerald-500' },
    { label: 'Valoración', value: '4.9', color: 'bg-purple-500', icon: StarIcon },
  ];

  const filteredRequests = requests.filter(r => {
    if (activeTab === 'pending') return r.status === 'pending';
    if (activeTab === 'accepted') return r.status === 'accepted';
    if (activeTab === 'completed') return r.status === 'completed';
    return true;
  });

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar */}
      <aside className="hidden lg:flex w-64 bg-white border-r border-slate-200 flex-col">
        <div className="p-6 border-b border-slate-200">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-primary rounded-xl flex items-center justify-center">
              <TruckIcon className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold">
              <span className="gradient-text">Muda</span>
              <span className="text-secondary">Fácil</span>
            </span>
          </Link>
          <div className="mt-4 px-3 py-1 bg-secondary/10 text-secondary text-xs font-medium rounded-full text-center">
            Panel Proveedor
          </div>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          {navItems.map((item) => (
            <Link key={item.label} href={item.href} className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${item.active ? 'bg-primary/10 text-primary font-medium' : 'text-slate-600 hover:bg-slate-50'}`}>
              <item.icon className="w-5 h-5" />
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="p-4 border-t border-slate-200">
          <Link href="/login" className="flex items-center gap-3 px-4 py-3 rounded-xl text-red-500 hover:bg-red-50">
            <LogOutIcon className="w-5 h-5" />
            Cerrar Sesión
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1">
        <header className="bg-white border-b border-slate-200 px-6 py-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-slate-900">Panel de Proveedor</h1>
              <p className="text-slate-500">Bienvenido, Transportes García</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 px-3 py-2 bg-emerald-50 text-emerald-700 rounded-lg">
                <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                <span className="text-sm font-medium">Disponible</span>
              </div>
              <div className="w-10 h-10 bg-gradient-primary rounded-full flex items-center justify-center">
                <UserIcon className="w-5 h-5 text-white" />
              </div>
            </div>
          </div>
        </header>

        <main className="p-6">
          {/* Stats */}
          <div className="grid md:grid-cols-4 gap-6 mb-8">
            {stats.map((stat, i) => (
              <div key={i} className="card p-6">
                <div className={`w-10 h-10 ${stat.color} rounded-xl flex items-center justify-center mb-4`}>
                  {stat.icon ? <stat.icon className="w-5 h-5 text-white" /> : <TruckIcon className="w-5 h-5 text-white" />}
                </div>
                <div className="text-2xl font-bold text-slate-900 mb-1">{stat.value}</div>
                <div className="text-slate-500 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Requests */}
          <div className="card p-6">
            <div className="flex flex-wrap justify-between items-center gap-4 mb-6">
              <h2 className="text-lg font-semibold text-slate-900">Solicitudes de Mudanza</h2>
              <div className="flex gap-2">
                {[
                  { key: 'pending', label: 'Pendientes' },
                  { key: 'accepted', label: 'Aceptadas' },
                  { key: 'completed', label: 'Completadas' },
                ].map((tab) => (
                  <button
                    key={tab.key}
                    onClick={() => setActiveTab(tab.key)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${activeTab === tab.key ? 'bg-primary text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              {filteredRequests.map((req) => (
                <div key={req.id} className="bg-slate-50 rounded-xl p-4">
                  <div className="flex flex-wrap justify-between items-start gap-4 mb-4">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <span className="font-medium text-slate-900">{req.id}</span>
                        <span className="badge bg-secondary/10 text-secondary">{req.service}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-slate-600">
                        <LocationIcon className="w-4 h-4 text-slate-400" />
                        <span>{req.origin}</span>
                        <ArrowRightIcon className="w-4 h-4 text-slate-400" />
                        <span>{req.destination}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-slate-500 mt-1">
                        <CalendarIcon className="w-4 h-4" />
                        {formatDate(req.date)}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-xl font-bold text-slate-900">{formatPrice(req.price)}</div>
                      {req.status === 'pending' && (
                        <div className="flex gap-2 mt-2">
                          <Button size="sm" variant="outline">Rechazar</Button>
                          <Button size="sm">Aceptar</Button>
                        </div>
                      )}
                      {req.status === 'accepted' && (
                        <span className="badge bg-primary/10 text-primary">
                          <ClockIcon className="w-3 h-3" /> Programada
                        </span>
                      )}
                      {req.status === 'completed' && (
                        <span className="badge bg-emerald-100 text-emerald-700">
                          <CheckCircleIcon className="w-3 h-3" /> Completada
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}

              {filteredRequests.length === 0 && (
                <div className="text-center py-8 text-slate-500">
                  No hay solicitudes en esta categoría
                </div>
              )}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="grid md:grid-cols-2 gap-6 mt-6">
            <div className="card p-6">
              <h3 className="font-semibold text-slate-900 mb-4">Próximas Mudanzas</h3>
              <div className="space-y-3">
                {requests.filter(r => r.status === 'accepted').map((req) => (
                  <div key={req.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                    <div>
                      <div className="font-medium text-slate-900 text-sm">{req.origin} → {req.destination}</div>
                      <div className="text-xs text-slate-500">{formatDate(req.date)}</div>
                    </div>
                    <Button variant="ghost" size="sm">Ver</Button>
                  </div>
                ))}
              </div>
            </div>

            <div className="card p-6">
              <h3 className="font-semibold text-slate-900 mb-4">Resumen de Ingresos</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-slate-600">Esta semana</span>
                  <span className="font-bold text-slate-900">1.250€</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-600">Este mes</span>
                  <span className="font-bold text-slate-900">4.850€</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-600">Pendiente de cobro</span>
                  <span className="font-bold text-amber-600">780€</span>
                </div>
                <div className="pt-3 border-t border-slate-200">
                  <Button variant="outline" className="w-full">Ver Detalle</Button>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
