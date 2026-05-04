import { Injectable, signal, computed, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

/**
 * Interfaz que define la estructura básica de un usuario.
 */
export interface User {
  email: string;
  password?: string; // Stored in plain text for this mock project
}

/**
 * AuthService:
 * Servicio encargado de gestionar la sesión del usuario utilizando localStorage.
 * Está protegido con isPlatformBrowser para evitar errores de SSR (Server-Side Rendering).
 */
@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly USERS_KEY = 'creesiente_users';
  private readonly SESSION_KEY = 'currentUser';
  private platformId = inject(PLATFORM_ID);
  
  // Usamos Signals para mantener un estado reactivo del usuario logueado
  private _currentUser = signal<User | null>(null);
  
  /** Señal de solo lectura para exponer el usuario actual */
  readonly currentUser = this._currentUser.asReadonly();
  
  /** Señal computada que retorna true si hay un usuario logueado */
  readonly isLoggedIn = computed(() => this._currentUser() !== null);

  constructor() {
    this.checkInitialSession();
  }

  private checkInitialSession() {
    if (isPlatformBrowser(this.platformId)) {
      try {
        const stored = localStorage.getItem(this.SESSION_KEY);
        if (stored) {
          this._currentUser.set(JSON.parse(stored));
        }
      } catch (e) {
        console.error('Error loading session', e);
      }
    }
  }

  private getUsers(): User[] {
    if (isPlatformBrowser(this.platformId)) {
      try {
        const usersStr = localStorage.getItem(this.USERS_KEY);
        return usersStr ? JSON.parse(usersStr) : [];
      } catch {
        return [];
      }
    }
    return [];
  }

  private saveUsers(users: User[]) {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem(this.USERS_KEY, JSON.stringify(users));
    }
  }

  signup(email: string, password: string): { success: boolean; error?: string } {
    if (!email.toLowerCase().endsWith('@gmail.com')) {
      return { success: false, error: 'auth.error.gmail' };
    }
    
    if (password.length < 6) {
      return { success: false, error: 'auth.error.password_length' };
    }

    const users = this.getUsers();
    if (users.find(u => u.email === email)) {
      return { success: false, error: 'auth.error.exists' };
    }

    const newUser: User = { email, password };
    users.push(newUser);
    this.saveUsers(users);

    this.setSession({ email });
    return { success: true };
  }

  login(email: string, password: string): { success: boolean; error?: string } {
    const users = this.getUsers();
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
      this.setSession({ email: user.email });
      return { success: true };
    }
    
    return { success: false, error: 'auth.error.invalid' };
  }

  logout() {
    this._currentUser.set(null);
    if (isPlatformBrowser(this.platformId)) {
      localStorage.removeItem(this.SESSION_KEY);
    }
  }

  private setSession(user: User) {
    this._currentUser.set(user);
    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem(this.SESSION_KEY, JSON.stringify(user));
    }
  }
}
