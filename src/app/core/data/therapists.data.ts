/**
 * THERAPISTS_MOCK_DATA:
 * Base de datos simulada que contiene el catálogo de terapeutas de Creesiente.
 * En un entorno de producción, estos datos se reemplazarían por llamadas HTTP a una API real (Ej. Node/NestJS o Firebase).
 * 
 * Nota Bilingüe: Los campos `zoneId` y `specialtyId` contienen las "claves de diccionario" 
 * que luego son interpretadas dinámicamente por el LanguageService en la UI.
 */
export interface Therapist {
  id: string;
  name: string;
  zoneId: string;
  specialtyId: string;
  isOnline: boolean;
  image: string;
  studies: string[];
  reviews: { id: number; text: string; author: string }[];
}

export const THERAPISTS_MOCK_DATA: Therapist[] = [
  { 
    id: '1', 
    name: 'Dr. Roberto Sánchez', 
    zoneId: 'zone.san_pedro', 
    specialtyId: 'spec.clinical', 
    isOnline: false, 
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=400',
    studies: [
      'Licenciatura en Psicología - UANL',
      'Maestría en Psicología Clínica - UDEM',
      'Diplomado en Terapia Breve'
    ],
    reviews: [
      { id: 1, text: 'Excelente atención, muy profesional y empático.', author: 'Paciente Anónimo' },
      { id: 2, text: 'Me ha ayudado muchísimo con mi ansiedad.', author: 'Laura M.' }
    ]
  },
  { 
    id: '2', 
    name: 'Dra. María Fernández', 
    zoneId: 'zone.cumbres', 
    specialtyId: 'spec.cbt', 
    isOnline: true, 
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=400',
    studies: [
      'Psicología General - Tec de Monterrey',
      'Especialidad en Terapia Cognitivo Conductual'
    ],
    reviews: [
      { id: 1, text: 'Muy clara en sus explicaciones, excelente terapeuta.', author: 'Carlos R.' }
    ]
  },
  { 
    id: '3', 
    name: 'Lic. Carlos Gómez', 
    zoneId: 'zone.carretera', 
    specialtyId: 'spec.couples', 
    isOnline: false, 
    image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=400',
    studies: [
      'Licenciatura en Psicología - UANL',
      'Certificación Gottman para Parejas'
    ],
    reviews: [
      { id: 1, text: 'Salvó nuestro matrimonio, muy recomendado.', author: 'Familia S.' }
    ]
  },
  { 
    id: '4', 
    name: 'Dra. Elena Ruiz', 
    zoneId: 'zone.centro', 
    specialtyId: 'spec.psychoanalysis', 
    isOnline: true, 
    image: 'https://images.unsplash.com/photo-1594824436951-7f12d8ed4521?auto=format&fit=crop&q=80&w=400',
    studies: [
      'Psicología - U-ERRE',
      'Doctorado en Psicoanálisis'
    ],
    reviews: [
      { id: 1, text: 'Un enfoque profundo y revelador.', author: 'M.A.' }
    ]
  },
  { 
    id: '5', 
    name: 'Lic. Javier Garza', 
    zoneId: 'zone.santa_catarina', 
    specialtyId: 'spec.stress', 
    isOnline: false, 
    image: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=400',
    studies: [
      'Psicología Clínica - UANL',
      'Mindfulness y Reducción de Estrés'
    ],
    reviews: [
      { id: 1, text: 'Me enseñó herramientas prácticas para el día a día.', author: 'Daniela G.' }
    ]
  },
  { 
    id: '6', 
    name: 'Dra. Ana Paola Silva', 
    zoneId: 'zone.san_pedro', 
    specialtyId: 'spec.neuro', 
    isOnline: false, 
    image: 'https://images.unsplash.com/photo-1527613426441-4da17471b66d?auto=format&fit=crop&q=80&w=400',
    studies: [
      'Medicina - Tec de Monterrey',
      'Especialidad en Neuropsicología Clínica'
    ],
    reviews: [
      { id: 1, text: 'La mejor especialista para evaluaciones precisas.', author: 'R. Treviño' },
      { id: 2, text: 'Trato muy humano y profesional.', author: 'Sra. Valdez' }
    ]
  }
];
