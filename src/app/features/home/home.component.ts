import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { LanguageService } from '../../core/services/language.service';
import { AuthService } from '../../core/services/auth.service';
import { FormsModule } from '@angular/forms';

/**
 * HomeComponent:
 * Página principal de aterrizaje (Landing Page) y Autenticación.
 * 
 * Funcionalidades:
 * - Muestra un hero section atractivo y dinámico.
 * - Gestiona el formulario de Login y Signup.
 * - Se comunica con AuthService para validar credenciales y registrar usuarios.
 * - Expone mensajes de error en la UI (ej. 'auth.error.invalid') si falla el proceso.
 */
@Component({
  selector: 'app-home',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="container">
      <div class="home-grid">
        <div class="hero-section">
          <h1 class="hero-title">{{ lang.translate('home.hero') }}</h1>
          <p class="hero-subtitle">{{ lang.translate('home.sub') }}</p>
          <div class="hero-image-placeholder">
            <img src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=600" alt="Medical professional" />
          </div>
        </div>
        
        <div class="auth-section">
          <div class="card auth-card">
            <h2>{{ isLogin ? lang.translate('app.login') : lang.translate('app.signup') }}</h2>
            
            @if (errorMessage) {
              <div class="error-banner">
                {{ lang.translate(errorMessage) }}
              </div>
            }
            
            <form (ngSubmit)="onSubmit()" class="auth-form">
              <div class="form-group">
                <label class="form-label">{{ lang.translate('app.email') }}</label>
                <input type="email" class="form-control" [placeholder]="lang.translate('auth.placeholder.email')" required [(ngModel)]="email" name="email">
              </div>
              
              <div class="form-group">
                <label class="form-label">{{ lang.translate('app.password') }}</label>
                <input type="password" class="form-control" placeholder="••••••••" required [(ngModel)]="password" name="password">
              </div>
              
              <button type="submit" class="btn-primary w-100">
                {{ isLogin ? lang.translate('app.login') : lang.translate('app.signup') }}
              </button>
            </form>
            
            <div class="auth-toggle">
              <button class="btn-link" (click)="toggleAuthMode()">
                {{ isLogin ? lang.translate('auth.no_account') + ' ' + lang.translate('auth.signup_action') : lang.translate('auth.has_account') + ' ' + lang.translate('auth.login_action') }}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .home-grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: var(--spacing-xl);
      align-items: center;
      min-height: calc(100vh - 120px);
    }
    
    @media (min-width: 768px) {
      .home-grid {
        grid-template-columns: 1.2fr 0.8fr;
      }
    }
    
    .hero-title {
      font-size: 3rem;
      font-weight: 800;
      color: var(--navy);
      line-height: 1.1;
      margin-bottom: var(--spacing-md);
    }
    
    .hero-subtitle {
      font-size: 1.25rem;
      color: var(--text-muted);
      margin-bottom: var(--spacing-lg);
    }
    
    .hero-image-placeholder {
      width: 100%;
      border-radius: var(--radius-soft);
      overflow: hidden;
      box-shadow: 0 20px 25px -5px rgba(0,0,0,0.1);
    }
    
    .hero-image-placeholder img {
      width: 100%;
      height: 400px;
      object-fit: cover;
      display: block;
    }
    
    .auth-card {
      padding: var(--spacing-xl);
    }
    
    .auth-card h2 {
      margin-bottom: var(--spacing-lg);
      color: var(--navy);
      text-align: center;
    }
    
    .error-banner {
      background-color: var(--blue-light);
      color: var(--blue-primary);
      padding: 12px;
      border-radius: var(--radius-soft);
      margin-bottom: var(--spacing-md);
      font-size: 0.875rem;
      font-weight: 600;
      text-align: center;
      border: 1px solid var(--blue-primary);
    }
    
    .w-100 {
      width: 100%;
      margin-top: var(--spacing-md);
    }
    
    .auth-toggle {
      margin-top: var(--spacing-md);
      text-align: center;
    }
    
    .btn-link {
      background: none;
      border: none;
      color: var(--blue-primary);
      cursor: pointer;
      font-weight: 500;
    }
    
    .btn-link:hover {
      text-decoration: underline;
    }
  `]
})
export class HomeComponent {
  lang = inject(LanguageService);
  router = inject(Router);
  authService = inject(AuthService);
  
  isLogin = true;
  email = '';
  password = '';
  errorMessage = '';

  toggleAuthMode() {
    this.isLogin = !this.isLogin;
    this.errorMessage = '';
  }

  onSubmit() {
    if (!this.email || !this.password) return;
    
    this.errorMessage = '';
    
    let result;
    if (this.isLogin) {
      result = this.authService.login(this.email, this.password);
    } else {
      result = this.authService.signup(this.email, this.password);
    }

    if (result.success) {
      this.router.navigate(['/dashboard']);
    } else {
      this.errorMessage = result.error || 'auth.error.invalid';
    }
  }
}
