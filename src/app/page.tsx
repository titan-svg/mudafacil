'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import { TruckIcon, MenuIcon, XIcon, ArrowRightIcon, CheckCircleIcon, ShieldIcon, BellIcon, ClockIcon, StarIcon, LocationIcon, CalendarIcon, BoxIcon } from '@/components/ui/Icons';
import { services, stats } from '@/data/mockData';

export default function HomePage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Navbar */}
      <nav className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-primary rounded-xl flex items-center justify-center">
                <TruckIcon className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold">
                <span className="gradient-text">Muda</span>
                <span className="text-secondary">Fácil</span>
              </span>
            </Link>
            <div className="hidden md:flex items-center gap-6">
              <Link href="/servicios" className="text-slate-600 hover:text-primary transition-colors">Servicios</Link>
              <Link href="/seguimiento" className="text-slate-600 hover:text-primary transition-colors">Seguimiento</Link>
              <Link href="/dashboard" className="text-slate-600 hover:text-primary transition-colors">Mi Cuenta</Link>
              <Link href="/login"><Button variant="outline" size="sm">Entrar</Button></Link>
              <Link href="/solicitar"><Button size="sm">Solicitar Mudanza</Button></Link>
            </div>
            <button className="md:hidden p-2" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <XIcon className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
            </button>
          </div>
        </div>
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t px-4 py-4 space-y-3">
            <Link href="/servicios" className="block py-2 text-slate-600">Servicios</Link>
            <Link href="/seguimiento" className="block py-2 text-slate-600">Seguimiento</Link>
            <Link href="/dashboard" className="block py-2 text-slate-600">Mi Cuenta</Link>
            <Link href="/login"><Button variant="outline" className="w-full">Entrar</Button></Link>
            <Link href="/solicitar"><Button className="w-full">Solicitar Mudanza</Button></Link>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <Image src="https://images.unsplash.com/photo-1600518464441-9154a4dea21b?w=1920&h=800&fit=crop" alt="Mudanza" fill className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 to-slate-900/60"></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="max-w-2xl">
            <h1 className="text-4xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Tu Mudanza, <span className="text-primary">Sin Estrés</span>
            </h1>
            <p className="text-lg text-slate-300 mb-8">
              Gestiona tu mudanza de principio a fin. Solicita, programa, paga y haz seguimiento desde una sola plataforma.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/solicitar">
                <Button size="lg" className="w-full sm:w-auto">
                  Solicitar Presupuesto
                  <ArrowRightIcon className="w-5 h-5" />
                </Button>
              </Link>
              <Link href="/servicios">
                <Button variant="outline" size="lg" className="w-full sm:w-auto border-white text-white hover:bg-white hover:text-primary">
                  Ver Servicios
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Quote Form */}
      <section className="py-8 -mt-16 relative z-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-xl p-6 lg:p-8">
            <h3 className="text-lg font-semibold text-slate-900 mb-4">Cotización Rápida</h3>
            <div className="grid md:grid-cols-4 gap-4">
              <div>
                <label className="block text-sm text-slate-500 mb-1">Origen</label>
                <div className="relative">
                  <LocationIcon className="w-5 h-5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input type="text" placeholder="Ciudad origen" className="input-field pl-10" />
                </div>
              </div>
              <div>
                <label className="block text-sm text-slate-500 mb-1">Destino</label>
                <div className="relative">
                  <LocationIcon className="w-5 h-5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input type="text" placeholder="Ciudad destino" className="input-field pl-10" />
                </div>
              </div>
              <div>
                <label className="block text-sm text-slate-500 mb-1">Fecha</label>
                <div className="relative">
                  <CalendarIcon className="w-5 h-5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input type="date" className="input-field pl-10" />
                </div>
              </div>
              <div className="flex items-end">
                <Link href="/solicitar" className="w-full">
                  <Button className="w-full">Calcular</Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold gradient-text mb-1">{stats.totalMovings.toLocaleString()}</div>
              <div className="text-slate-500">Mudanzas Realizadas</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold gradient-text mb-1">{stats.happyCustomers.toLocaleString()}</div>
              <div className="text-slate-500">Clientes Satisfechos</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold gradient-text mb-1">{stats.citiesCovered}</div>
              <div className="text-slate-500">Ciudades Cubiertas</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold gradient-text mb-1">{stats.avgRating}</div>
              <div className="text-slate-500 flex items-center justify-center gap-1">
                <StarIcon className="w-4 h-4 text-amber-400" /> Valoración Media
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">
              Nuestros <span className="gradient-text">Servicios</span>
            </h2>
            <p className="text-slate-500 max-w-2xl mx-auto">
              Elige el servicio que mejor se adapte a tus necesidades
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, i) => (
              <div key={i} className={`card p-8 relative ${service.popular ? 'border-2 border-primary' : ''}`}>
                {service.popular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 badge badge-primary">Más Popular</span>
                )}
                <div className="w-14 h-14 bg-gradient-primary rounded-xl flex items-center justify-center mb-6">
                  {service.icon === 'truck' && <TruckIcon className="w-7 h-7 text-white" />}
                  {service.icon === 'box' && <BoxIcon className="w-7 h-7 text-white" />}
                  {service.icon === 'star' && <StarIcon className="w-7 h-7 text-white" />}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">{service.name}</h3>
                <p className="text-slate-500 mb-4">{service.description}</p>
                <div className="text-2xl font-bold gradient-text mb-6">{service.price}</div>
                <ul className="space-y-2 mb-6">
                  {service.features.map((f, j) => (
                    <li key={j} className="flex items-center gap-2 text-sm text-slate-600">
                      <CheckCircleIcon className="w-5 h-5 text-primary" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link href="/solicitar">
                  <Button variant={service.popular ? 'primary' : 'outline'} className="w-full">
                    Solicitar
                  </Button>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">
              ¿Por qué <span className="gradient-text">MudaFácil</span>?
            </h2>
          </div>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { icon: CalendarIcon, title: 'Programa Online', desc: 'Elige fecha y hora que mejor te convenga' },
              { icon: ShieldIcon, title: 'Pagos Seguros', desc: 'Transacciones protegidas con encriptación' },
              { icon: BellIcon, title: 'Notificaciones', desc: 'Mantente informado en cada paso' },
              { icon: ClockIcon, title: 'Seguimiento', desc: 'Rastrea tu mudanza en tiempo real' },
            ].map((f, i) => (
              <div key={i} className="card p-6 text-center">
                <div className="w-12 h-12 bg-gradient-primary rounded-xl flex items-center justify-center mx-auto mb-4">
                  <f.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold text-slate-900 mb-2">{f.title}</h3>
                <p className="text-sm text-slate-500">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-primary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">¿Listo para tu próxima mudanza?</h2>
          <p className="text-lg text-orange-100 mb-8">Solicita tu presupuesto gratis en menos de 2 minutos</p>
          <Link href="/solicitar">
            <Button size="lg" className="bg-white text-primary hover:bg-slate-100">
              Empezar Ahora
              <ArrowRightIcon className="w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 bg-gradient-primary rounded-xl flex items-center justify-center">
                  <TruckIcon className="w-6 h-6 text-white" />
                </div>
                <span className="text-xl font-bold">MudaFácil</span>
              </div>
              <p className="text-slate-400 text-sm">Gestión integral de mudanzas</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Servicios</h4>
              <ul className="space-y-2 text-slate-400 text-sm">
                <li><Link href="/servicios" className="hover:text-white">Mudanza Básica</Link></li>
                <li><Link href="/servicios" className="hover:text-white">Mudanza Estándar</Link></li>
                <li><Link href="/servicios" className="hover:text-white">Mudanza Premium</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Cuenta</h4>
              <ul className="space-y-2 text-slate-400 text-sm">
                <li><Link href="/dashboard" className="hover:text-white">Mi Cuenta</Link></li>
                <li><Link href="/seguimiento" className="hover:text-white">Seguimiento</Link></li>
                <li><Link href="/pagos" className="hover:text-white">Pagos</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-slate-400 text-sm">
                <li><a href="#" className="hover:text-white">Privacidad</a></li>
                <li><a href="#" className="hover:text-white">Términos</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-800 pt-8 text-center text-slate-400 text-sm">
            <p>&copy; 2026 MudaFácil. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
