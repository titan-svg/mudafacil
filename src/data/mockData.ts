export interface Moving {
  id: string;
  userId: string;
  status: 'pending' | 'confirmed' | 'in_progress' | 'completed' | 'cancelled';
  origin: {
    address: string;
    city: string;
    floor: number;
    elevator: boolean;
  };
  destination: {
    address: string;
    city: string;
    floor: number;
    elevator: boolean;
  };
  date: string;
  timeSlot: string;
  serviceType: 'basic' | 'standard' | 'premium';
  items: string[];
  estimatedPrice: number;
  finalPrice?: number;
  providerId?: string;
  providerName?: string;
  createdAt: string;
  notes?: string;
}

export interface Notification {
  id: string;
  userId: string;
  type: 'status_update' | 'payment' | 'reminder' | 'promotion' | 'message';
  title: string;
  message: string;
  isRead: boolean;
  timestamp: string;
  movingId?: string;
}

export interface Payment {
  id: string;
  movingId: string;
  amount: number;
  status: 'pending' | 'completed' | 'failed' | 'refunded';
  method: 'card' | 'transfer' | 'cash';
  cardLast4?: string;
  timestamp: string;
}

export interface Provider {
  id: string;
  name: string;
  rating: number;
  completedJobs: number;
  avatar: string;
  verified: boolean;
}

export const services = [
  {
    id: 'basic',
    name: 'Mudanza Básica',
    description: 'Transporte de tus pertenencias. Tú empacas y desempacas.',
    price: 'Desde 150€',
    features: ['Transporte seguro', 'Conductor profesional', 'Seguro básico incluido'],
    icon: 'truck',
  },
  {
    id: 'standard',
    name: 'Mudanza Estándar',
    description: 'Incluye empaque básico y montaje de muebles.',
    price: 'Desde 350€',
    features: ['Todo lo básico', 'Empaque de objetos frágiles', 'Montaje/desmontaje de muebles', 'Material de embalaje'],
    icon: 'box',
    popular: true,
  },
  {
    id: 'premium',
    name: 'Mudanza Premium',
    description: 'Servicio completo. Nos encargamos de todo.',
    price: 'Desde 600€',
    features: ['Todo lo estándar', 'Empaque completo', 'Desempaque en destino', 'Limpieza post-mudanza', 'Gestor personal'],
    icon: 'star',
  },
];

export const movings: Moving[] = [
  {
    id: 'm1',
    userId: 'u1',
    status: 'in_progress',
    origin: { address: 'Calle Mayor 15, 3º B', city: 'Madrid', floor: 3, elevator: true },
    destination: { address: 'Av. Diagonal 450, 5º A', city: 'Barcelona', floor: 5, elevator: true },
    date: '2026-03-20',
    timeSlot: '09:00 - 12:00',
    serviceType: 'standard',
    items: ['Sofá 3 plazas', 'Cama doble', 'Mesa comedor', 'Armario', '20 cajas aprox.'],
    estimatedPrice: 850,
    providerId: 'p1',
    providerName: 'Mudanzas Express Madrid',
    createdAt: '2026-03-15T10:30:00',
    notes: 'Cuidado con el piano vertical',
  },
  {
    id: 'm2',
    userId: 'u1',
    status: 'confirmed',
    origin: { address: 'Plaza España 8, 2º', city: 'Valencia', floor: 2, elevator: false },
    destination: { address: 'Calle Serrano 120, 4º', city: 'Madrid', floor: 4, elevator: true },
    date: '2026-03-25',
    timeSlot: '14:00 - 18:00',
    serviceType: 'premium',
    items: ['Muebles completos', 'Electrodomésticos', '40 cajas aprox.'],
    estimatedPrice: 1200,
    providerId: 'p2',
    providerName: 'Transportes García',
    createdAt: '2026-03-16T14:00:00',
  },
  {
    id: 'm3',
    userId: 'u1',
    status: 'completed',
    origin: { address: 'Rambla Catalunya 55', city: 'Barcelona', floor: 1, elevator: true },
    destination: { address: 'Calle Princesa 23', city: 'Barcelona', floor: 0, elevator: false },
    date: '2026-03-10',
    timeSlot: '10:00 - 13:00',
    serviceType: 'basic',
    items: ['10 cajas', 'Maletas'],
    estimatedPrice: 180,
    finalPrice: 180,
    providerId: 'p3',
    providerName: 'MudaRápido BCN',
    createdAt: '2026-03-05T09:00:00',
  },
];

export const notifications: Notification[] = [
  {
    id: 'n1',
    userId: 'u1',
    type: 'status_update',
    title: 'Mudanza en camino',
    message: 'Tu equipo de mudanza ha salido hacia tu dirección. Llegarán en aproximadamente 30 minutos.',
    isRead: false,
    timestamp: '2026-03-18T08:30:00',
    movingId: 'm1',
  },
  {
    id: 'n2',
    userId: 'u1',
    type: 'payment',
    title: 'Pago confirmado',
    message: 'Hemos recibido tu pago de 850€ para la mudanza #M1. Gracias por confiar en nosotros.',
    isRead: false,
    timestamp: '2026-03-17T16:45:00',
    movingId: 'm1',
  },
  {
    id: 'n3',
    userId: 'u1',
    type: 'reminder',
    title: 'Recordatorio: Mudanza mañana',
    message: 'Recuerda que tu mudanza está programada para mañana a las 09:00. ¿Tienes todo listo?',
    isRead: true,
    timestamp: '2026-03-19T10:00:00',
    movingId: 'm1',
  },
  {
    id: 'n4',
    userId: 'u1',
    type: 'promotion',
    title: '¡20% de descuento!',
    message: 'Usa el código PRIMAVERA20 en tu próxima mudanza y obtén un 20% de descuento.',
    isRead: true,
    timestamp: '2026-03-15T12:00:00',
  },
];

export const payments: Payment[] = [
  {
    id: 'pay1',
    movingId: 'm1',
    amount: 850,
    status: 'completed',
    method: 'card',
    cardLast4: '4242',
    timestamp: '2026-03-17T16:45:00',
  },
  {
    id: 'pay2',
    movingId: 'm2',
    amount: 300,
    status: 'pending',
    method: 'card',
    timestamp: '2026-03-16T14:30:00',
  },
  {
    id: 'pay3',
    movingId: 'm3',
    amount: 180,
    status: 'completed',
    method: 'cash',
    timestamp: '2026-03-10T13:30:00',
  },
];

export const providers: Provider[] = [
  { id: 'p1', name: 'Mudanzas Express Madrid', rating: 4.8, completedJobs: 342, avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&h=150&fit=crop', verified: true },
  { id: 'p2', name: 'Transportes García', rating: 4.6, completedJobs: 215, avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop', verified: true },
  { id: 'p3', name: 'MudaRápido BCN', rating: 4.9, completedJobs: 567, avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop', verified: true },
];

export const stats = {
  totalMovings: 15420,
  happyCustomers: 12800,
  citiesCovered: 52,
  avgRating: 4.8,
};

export const statusLabels: Record<string, string> = {
  pending: 'Pendiente',
  confirmed: 'Confirmada',
  in_progress: 'En Proceso',
  completed: 'Completada',
  cancelled: 'Cancelada',
};

export const statusColors: Record<string, string> = {
  pending: 'badge-warning',
  confirmed: 'badge-secondary',
  in_progress: 'badge-primary',
  completed: 'badge-success',
  cancelled: 'badge-error',
};

export function formatPrice(price: number): string {
  return new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' }).format(price);
}

export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' });
}

export function formatDateTime(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleString('es-ES', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
}
