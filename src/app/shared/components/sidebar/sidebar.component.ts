import { Component, input, output, inject } from '@angular/core';
import { RouterLink, Router } from '@angular/router';
import { LanguageService } from '../../../core/services/language.service';
import { AuthService } from '../../../core/services/auth.service';

/**
 * SidebarComponent:
 * Componente de navegación lateral tipo "Off-canvas" o "Hamburguesa".
 * 
 * Funcionalidades:
 * - Se despliega de forma animada (a través de CSS transitions y la clase .open).
 * - Provee acceso rápido a las secciones protegidas (Dashboard, Guardados, Chat).
 * - Maneja la función de "Cerrar Sesión", limpiando el estado global a través del AuthService.
 */
@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterLink],
  template: `
    <aside class="sidebar" [class.open]="isOpen()">
      <div class="sidebar-header">
        <h2>{{ lang.translate('sidebar.menu') }}</h2>
        <button class="close-btn" (click)="close.emit()" aria-label="Close menu">&times;</button>
      </div>
      
      <nav class="sidebar-nav">
        <a routerLink="/dashboard" (click)="close.emit()" class="nav-link">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>
          {{ lang.translate('sidebar.home') }}
        </a>
        <a routerLink="/saved" (click)="close.emit()" class="nav-link">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/></svg>
          {{ lang.translate('nav.saved') }}
        </a>
        <a routerLink="/chat" (click)="close.emit()" class="nav-link">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg>
          {{ lang.translate('nav.chat') }}
        </a>
      </nav>
      
      <div class="sidebar-footer">
        <button class="logout-btn" (click)="logout()">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>
          {{ lang.translate('nav.logout') }}
        </button>
      </div>
    </aside>
  `,
  styles: [`
    .sidebar {
      position: fixed;
      top: 0;
      right: -320px;
      width: 320px;
      height: 100vh;
      background-color: var(--white);
      box-shadow: -4px 0 15px rgba(0,0,0,0.05);
      z-index: 1000;
      transition: right 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      display: flex;
      flex-direction: column;
    }
    
    .sidebar.open {
      right: 0;
    }
    
    .sidebar-header {
      padding: var(--spacing-lg);
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-bottom: 1px solid var(--bg-light);
    }
    
    .sidebar-header h2 {
      color: var(--navy);
      font-weight: 700;
    }
    
    .close-btn {
      background: none;
      border: none;
      font-size: 2rem;
      cursor: pointer;
      color: var(--text-muted);
      line-height: 1;
    }
    
    .sidebar-nav {
      flex: 1;
      padding: var(--spacing-md) 0;
      display: flex;
      flex-direction: column;
    }
    
    .nav-link {
      padding: var(--spacing-md) var(--spacing-lg);
      display: flex;
      align-items: center;
      gap: 12px;
      text-decoration: none;
      color: var(--text-dark);
      font-weight: 500;
      transition: background-color 0.2s, color 0.2s;
    }
    
    .nav-link:hover {
      background-color: var(--bg-light);
      color: var(--blue-primary);
    }
    
    .sidebar-footer {
      padding: var(--spacing-lg);
      border-top: 1px solid var(--bg-light);
    }
    
    .logout-btn {
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      padding: 0.75rem;
      background-color: transparent;
      border: 1px solid var(--text-muted);
      color: var(--text-muted);
      border-radius: var(--radius-soft);
      cursor: pointer;
      font-weight: 600;
      transition: all 0.2s;
    }
    
    .logout-btn:hover {
      background-color: #fee2e2;
      border-color: #ef4444;
      color: #ef4444;
    }
  `]
})
export class SidebarComponent {
  isOpen = input<boolean>(false);
  close = output<void>();
  
  lang = inject(LanguageService);
  router = inject(Router);
  authService = inject(AuthService);

  logout() {
    this.close.emit();
    this.authService.logout();
    this.router.navigate(['/']);
  }
}
