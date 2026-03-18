'use client';

import Link from 'next/link';
import Button from '@/components/ui/Button';
import { TruckIcon, BellIcon, CheckCircleIcon, CreditCardIcon, CalendarIcon, ArrowLeftIcon } from '@/components/ui/Icons';
import { notifications, formatDateTime } from '@/data/mockData';

export default function NotificacionesPage() {
  const typeIcons: Record<string, typeof BellIcon> = {
    status_update: TruckIcon,
    payment: CreditCardIcon,
    reminder: CalendarIcon,
    promotion: BellIcon,
    message: BellIcon,
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <nav className="bg-white shadow-sm">
        <div className="max-w-3xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/dashboard" className="flex items-center gap-2 text-slate-600 hover:text-primary">
            <ArrowLeftIcon className="w-5 h-5" />
            Volver
          </Link>
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
              <TruckIcon className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold"><span className="gradient-text">Muda</span><span className="text-secondary">Fácil</span></span>
          </Link>
          <Button variant="ghost" size="sm">Marcar leídas</Button>
        </div>
      </nav>

      <div className="max-w-3xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold text-slate-900 mb-6">Notificaciones</h1>

        <div className="space-y-3">
          {notifications.map((notif) => {
            const Icon = typeIcons[notif.type] || BellIcon;
            return (
              <div key={notif.id} className={`card p-4 flex gap-4 ${!notif.isRead ? 'border-l-4 border-l-primary' : ''}`}>
                <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${!notif.isRead ? 'bg-primary/10' : 'bg-slate-100'}`}>
                  <Icon className={`w-5 h-5 ${!notif.isRead ? 'text-primary' : 'text-slate-400'}`} />
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start mb-1">
                    <h3 className={`font-medium ${!notif.isRead ? 'text-slate-900' : 'text-slate-600'}`}>{notif.title}</h3>
                    <span className="text-xs text-slate-400">{formatDateTime(notif.timestamp)}</span>
                  </div>
                  <p className="text-sm text-slate-500">{notif.message}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
