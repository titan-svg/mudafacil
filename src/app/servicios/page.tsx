'use client';

import Link from 'next/link';
import Button from '@/components/ui/Button';
import { TruckIcon, BoxIcon, StarIcon, CheckCircleIcon, ArrowRightIcon, ShieldIcon, ClockIcon, PhoneIcon } from '@/components/ui/Icons';
import { services } from '@/data/mockData';

export default function ServiciosPage() {
  const faqs = [
    { q: '¿Cuánto tiempo antes debo reservar?', a: 'Recomendamos reservar con al menos 2 semanas de antelación, aunque podemos gestionar mudanzas urgentes con 48h de aviso.' },
    { q: '¿Qué incluye el embalaje?', a: 'El servicio de embalaje incluye cajas de cartón, papel de burbujas, cinta adhesiva y etiquetado de todas las cajas.' },
    { q: '¿Tienen seguro?', a: 'Sí, todas nuestras mudanzas incluyen seguro básico. Puedes contratar cobertura adicional para objetos de valor.' },
    { q: '¿Trabajan en festivos?', a: 'Sí, trabajamos todos los días del año. Los servicios en festivos tienen un pequeño recargo.' },
  ];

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
            <div className="flex items-center gap-4">
              <Link href="/login"><Button variant="outline" size="sm">Entrar</Button></Link>
              <Link href="/solicitar"><Button size="sm">Solicitar Mudanza</Button></Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="bg-gradient-primary py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold text-white mb-4">Nuestros Servicios</h1>
          <p className="text-lg text-orange-100 max-w-2xl mx-auto">
            Soluciones de mudanza adaptadas a tus necesidades. Desde transporte básico hasta servicio premium todo incluido.
          </p>
        </div>
      </section>

      {/* Services */}
      <section className="py-16 -mt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, i) => (
              <div key={i} className={`card p-8 relative ${service.popular ? 'border-2 border-primary shadow-lg' : ''}`}>
                {service.popular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 badge badge-primary">Más Popular</span>
                )}
                <div className="w-16 h-16 bg-gradient-primary rounded-2xl flex items-center justify-center mb-6">
                  {service.icon === 'truck' && <TruckIcon className="w-8 h-8 text-white" />}
                  {service.icon === 'box' && <BoxIcon className="w-8 h-8 text-white" />}
                  {service.icon === 'star' && <StarIcon className="w-8 h-8 text-white" />}
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-2">{service.name}</h3>
                <p className="text-slate-500 mb-4">{service.description}</p>
                <div className="text-3xl font-bold gradient-text mb-6">{service.price}</div>
                <ul className="space-y-3 mb-8">
                  {service.features.map((f, j) => (
                    <li key={j} className="flex items-start gap-3 text-slate-600">
                      <CheckCircleIcon className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link href="/solicitar">
                  <Button variant={service.popular ? 'primary' : 'outline'} className="w-full">
                    Solicitar
                    <ArrowRightIcon className="w-4 h-4" />
                  </Button>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-slate-900 text-center mb-12">
            ¿Por qué elegir <span className="gradient-text">MudaFácil</span>?
          </h2>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { icon: ShieldIcon, title: 'Seguro Incluido', desc: 'Todos tus objetos protegidos durante el transporte' },
              { icon: ClockIcon, title: 'Puntualidad', desc: 'Llegamos a la hora acordada, siempre' },
              { icon: StarIcon, title: 'Profesionales', desc: 'Equipo experimentado y cuidadoso' },
              { icon: PhoneIcon, title: 'Soporte 24/7', desc: 'Atención al cliente todos los días' },
            ].map((item, i) => (
              <div key={i} className="text-center">
                <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <item.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-semibold text-slate-900 mb-2">{item.title}</h3>
                <p className="text-sm text-slate-500">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-slate-900 text-center mb-12">Preguntas Frecuentes</h2>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="card p-6">
                <h3 className="font-semibold text-slate-900 mb-2">{faq.q}</h3>
                <p className="text-slate-500">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-primary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-6">¿Listo para tu mudanza?</h2>
          <p className="text-lg text-orange-100 mb-8">Solicita tu presupuesto sin compromiso</p>
          <Link href="/solicitar">
            <Button size="lg" className="bg-white text-primary hover:bg-slate-100">
              Solicitar Presupuesto
              <ArrowRightIcon className="w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
              <TruckIcon className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold">MudaFácil</span>
          </div>
          <p className="text-slate-400 text-sm">&copy; 2026 MudaFácil. Todos los derechos reservados.</p>
        </div>
      </footer>
    </div>
  );
}
