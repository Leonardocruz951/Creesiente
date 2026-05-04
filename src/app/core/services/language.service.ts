import { Injectable, signal, computed, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

/**
 * LanguageService:
 * Maneja la lógica de internacionalización de la aplicación.
 * Mantiene un estado reactivo del idioma actual y provee un diccionario de mapeo.
 * Persiste la preferencia del usuario en localStorage respetando SSR.
 */
@Injectable({
  providedIn: 'root'
})
export class LanguageService {
  private readonly LANG_KEY = 'creesiente_lang';
  // Señal que almacena el idioma actual, por defecto Español
  private readonly _lang = signal<'ESP' | 'ENG'>('ESP');
  private platformId = inject(PLATFORM_ID);

  readonly currentLang = this._lang.asReadonly();
  
  /** Booleano reactivo útil para condicionales en el HTML */
  readonly isSpanish = computed(() => this._lang() === 'ESP');

  constructor() {
    if (isPlatformBrowser(this.platformId)) {
      const savedLang = localStorage.getItem(this.LANG_KEY) as 'ESP' | 'ENG';
      if (savedLang) {
        this._lang.set(savedLang);
      }
    }
  }

  toggleLanguage() {
    const newLang = this._lang() === 'ESP' ? 'ENG' : 'ESP';
    this._lang.set(newLang);
    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem(this.LANG_KEY, newLang);
    }
  }

  // Simple dictionary structure for the prototype
  private dictionary = {
    'ESP': {
      'app.title': 'Creesiente',
      'app.login': 'Iniciar Sesión',
      'app.signup': 'Registrarse',
      'app.email': 'Correo Electrónico',
      'app.password': 'Contraseña',
      'auth.placeholder.email': 'nombre@gmail.com',
      'auth.no_account': '¿No tienes cuenta?',
      'auth.signup_action': 'Regístrate',
      'auth.has_account': '¿Ya tienes cuenta?',
      'auth.login_action': 'Inicia sesión',
      'dashboard.search': 'Buscar Terapeuta',
      'dashboard.online': 'En Línea',
      'dashboard.presencial': 'Presencial',
      'dashboard.view_profile': 'Ver Perfil',
      'nav.saved': 'Guardados',
      'nav.chat': 'Chat',
      'nav.logout': 'Cerrar Sesión',
      'sidebar.menu': 'Menú',
      'sidebar.home': 'Inicio / Buscar Terapeutas',
      'profile.contact': 'Contactar',
      'profile.studies': 'Estudios y Formación',
      'profile.specialties': 'Especialidades',
      'profile.reviews': 'Comentarios',
      'home.hero': 'Tu bienestar emocional comienza aquí',
      'home.sub': 'Encuentra a los mejores especialistas en Monterrey',
      'saved.recommended': 'Recomendados para ti',
      'saved.view': 'Ver',
      'chat.messages': 'Mensajes',
      'chat.online': 'En línea',
      'chat.placeholder': 'Escribe un mensaje...',
      // Zones
      'zone.all': 'Todas las zonas',
      'zone.san_pedro': 'San Pedro',
      'zone.cumbres': 'Cumbres',
      'zone.carretera': 'Carretera Nacional',
      'zone.santa_catarina': 'Santa Catarina',
      'zone.centro': 'Centro Monterrey',
      // Specialties
      'spec.clinical': 'Psicología Clínica',
      'spec.cbt': 'Terapia Cognitivo Conductual',
      'spec.couples': 'Terapia de Pareja',
      'spec.psychoanalysis': 'Psicoanálisis',
      'spec.stress': 'Manejo de Estrés y Ansiedad',
      'spec.neuro': 'Neuropsicología Clínica',
      // Auth Errors
      'auth.error.gmail': 'Solo se permiten correos de @gmail.com',
      'auth.error.password_length': 'La contraseña debe tener al menos 6 caracteres',
      'auth.error.exists': 'Este correo ya está registrado',
      'auth.error.invalid': 'Correo o contraseña incorrectos'
    },
    'ENG': {
      'app.title': 'Creesiente',
      'app.login': 'Login',
      'app.signup': 'Sign Up',
      'app.email': 'Email',
      'app.password': 'Password',
      'auth.placeholder.email': 'name@gmail.com',
      'auth.no_account': "Don't have an account?",
      'auth.signup_action': 'Sign up',
      'auth.has_account': 'Already have an account?',
      'auth.login_action': 'Log in',
      'dashboard.search': 'Search Therapist',
      'dashboard.online': 'Online',
      'dashboard.presencial': 'In-Person',
      'dashboard.view_profile': 'View Profile',
      'nav.saved': 'Saved',
      'nav.chat': 'Chat',
      'nav.logout': 'Log Out',
      'sidebar.menu': 'Menu',
      'sidebar.home': 'Home / Find a Therapist',
      'profile.contact': 'Contact',
      'profile.studies': 'Education & Training',
      'profile.specialties': 'Specialties',
      'profile.reviews': 'Reviews',
      'home.hero': 'Your emotional well-being starts here',
      'home.sub': 'Find the best specialists in Monterrey',
      'saved.recommended': 'Recommended for you',
      'saved.view': 'View',
      'chat.messages': 'Messages',
      'chat.online': 'Online',
      'chat.placeholder': 'Write a message...',
      // Zones
      'zone.all': 'All zones',
      'zone.san_pedro': 'San Pedro',
      'zone.cumbres': 'Cumbres',
      'zone.carretera': 'South Monterrey',
      'zone.santa_catarina': 'Santa Catarina',
      'zone.centro': 'Monterrey Downtown',
      // Specialties
      'spec.clinical': 'Clinical Psychology',
      'spec.cbt': 'Cognitive Behavioral Therapy (CBT)',
      'spec.couples': 'Couples Therapy',
      'spec.psychoanalysis': 'Psychoanalysis',
      'spec.stress': 'Stress and Anxiety Management',
      'spec.neuro': 'Clinical Neuropsychology',
      // Auth Errors
      'auth.error.gmail': 'Only @gmail.com emails are allowed',
      'auth.error.password_length': 'Password must be at least 6 characters long',
      'auth.error.exists': 'This email is already registered',
      'auth.error.invalid': 'Invalid email or password'
    }
  };

  translate(key: string): string {
    const langDict = this.dictionary[this._lang()] as Record<string, string>;
    return langDict[key] || key;
  }
}
