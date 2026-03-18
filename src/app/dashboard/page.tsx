'use client';

import Link from 'next/link';
import Button from '@/components/ui/Button';
import { TruckIcon, HomeIcon, PackageIcon, BellIcon, CreditCardIcon, SettingsIcon, LogOutIcon, CalendarIcon, LocationIcon, ClockIcon, ArrowRightIcon } from '@/components/ui/Icons';
import { movings, statusLabels, statusColors, formatPrice, formatDate } from '@/data/mockData';

export default function DashboardPage() {
  const navItems = [
    { href: '/dashboard', icon: HomeIcon, label: 'Inicio', active: true },
    { href: '/seguimiento', icon: PackageIcon, label: 'Mis Mudanzas' },
    { href: '/notificaciones', icon: BellIcon, label: 'Notificaciones' },
    { href: '/pagos', icon: CreditCardIcon, label: 'Pagos' },
    { href: '/proveedor', icon: TruckIcon, label: 'Ser Proveedor' },
    { href: '/login', icon: SettingsIcon, label: 'Configuración' },
  ];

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
        </div>
        <nav className="flex-1 p-4 space-y-1">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${item.active ? 'bg-primary/10 text-primary font-medium' : 'text-slate-600 hover:bg-slate-50'}`}>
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
              <h1 className="text-2xl font-bold text-slate-900">Mi Panel</h1>
              <p className="text-slate-500">Bienvenido de nuevo, Juan</p>
            </div>
            <Link href="/solicitar">
              <Button>
                Nueva Mudanza
                <ArrowRightIcon className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </header>

        <main className="p-6">
          {/* Stats */}
          <div className="grid md:grid-cols-4 gap-6 mb-8">
            {[
              { label: 'Mudanzas Activas', value: '2', color: 'bg-primary' },
              { label: 'Completadas', value: '8', color: 'bg-emerald-500' },
              { label: 'Próxima Mudanza', value: '2 días', color: 'bg-secondary' },
              { label: 'Total Gastado', value: '2.430€', color: 'bg-purple-500' },
            ].map((stat, i) => (
              <div key={i} className="card p-6">
                <div className={`w-10 h-10 ${stat.color} rounded-xl flex items-center justify-center mb-4`}>
                  <TruckIcon className="w-5 h-5 text-white" />
                </div>
                <div className="text-2xl font-bold text-slate-900 mb-1">{stat.value}</div>
                <div className="text-slate-500 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Active Movings */}
          <div className="card p-6 mb-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-semibold text-slate-900">Mis Mudanzas</h2>
              <Link href="/seguimiento" className="text-primary text-sm font-medium hover:underline">Ver todas</Link>
            </div>
            <div className="space-y-4">
              {movings.map((moving) => (
                <div key={moving.id} className="bg-slate-50 rounded-xl p-4">
                  <div className="flex flex-wrap justify-between items-start gap-4 mb-4">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <LocationIcon className="w-4 h-4 text-slate-400" />
                        <span className="text-sm text-slate-600">{moving.origin.city}</span>
                        <ArrowRightIcon className="w-4 h-4 text-slate-400" />
                        <span className="text-sm text-slate-600">{moving.destination.city}</span>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-slate-500">
                        <span className="flex items-center gap-1">
                          <CalendarIcon className="w-4 h-4" />
                          {formatDate(moving.date)}
                        </span>
                        <span className="flex items-center gap-1">
                          <ClockIcon className="w-4 h-4" />
                          {moving.timeSlot}
                        </span>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className={`badge ${statusColors[moving.status]}`}>
                        {statusLabels[moving.status]}
                      </span>
                      <div className="text-lg font-bold text-slate-900 mt-2">{formatPrice(moving.estimatedPrice)}</div>
                    </div>
                  </div>
                  <div className="flex justify-between items-center pt-4 border-t border-slate-200">
                    <span className="text-sm text-slate-500">{moving.providerName}</span>
                    <Link href={`/seguimiento`}>
                      <Button variant="ghost" size="sm">Ver Detalles</Button>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
