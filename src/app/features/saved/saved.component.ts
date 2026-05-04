import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LanguageService } from '../../core/services/language.service';

@Component({
  selector: 'app-saved',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="container">
      <div class="page-header">
        <h1 class="page-title">{{ lang.translate('nav.saved') }}</h1>
      </div>

      <div class="saved-section">
        <div class="therapists-list">
          @for (therapist of savedTherapists; track therapist.id) {
            <div class="card list-card">
              <img [src]="therapist.image" [alt]="therapist.name" class="list-image">
              <div class="list-info">
                <h3>{{ therapist.name }}</h3>
                <p class="specialty">{{ therapist.specialty }}</p>
                <div class="badges">
                  <span class="badge">{{ therapist.isOnline ? lang.translate('dashboard.online') : lang.translate('dashboard.presencial') }}</span>
                </div>
              </div>
              <div class="list-actions">
                <a [routerLink]="['/profile', therapist.id]" class="btn-primary">{{ lang.translate('saved.view') }}</a>
              </div>
            </div>
          }
        </div>
      </div>

      <div class="recommended-section">
        <h2 class="section-title">{{ lang.translate('saved.recommended') }}</h2>
        <div class="therapists-list">
          @for (therapist of recommendedTherapists; track therapist.id) {
            <div class="card list-card">
              <img [src]="therapist.image" [alt]="therapist.name" class="list-image">
              <div class="list-info">
                <h3>{{ therapist.name }}</h3>
                <p class="specialty">{{ therapist.specialty }}</p>
              </div>
              <div class="list-actions">
                <a [routerLink]="['/profile', therapist.id]" class="btn-secondary">{{ lang.translate('saved.view') }}</a>
              </div>
            </div>
          }
        </div>
      </div>
    </div>
  `,
  styles: [`
    .section-title {
      color: var(--navy);
      margin: var(--spacing-xl) 0 var(--spacing-md);
      font-size: 1.5rem;
    }
    
    .therapists-list {
      display: flex;
      flex-direction: column;
      gap: var(--spacing-md);
    }
    
    .list-card {
      display: flex;
      align-items: center;
      padding: var(--spacing-md);
      gap: var(--spacing-md);
    }
    
    .list-image {
      width: 80px;
      height: 80px;
      border-radius: var(--radius-soft);
      object-fit: cover;
    }
    
    .list-info {
      flex: 1;
    }
    
    .list-info h3 {
      color: var(--navy);
      margin-bottom: 4px;
      font-size: 1.125rem;
    }
    
    .specialty {
      color: var(--text-muted);
      font-size: 0.875rem;
      margin-bottom: 8px;
    }
    
    .badge {
      display: inline-block;
      padding: 4px 10px;
      background-color: var(--blue-light);
      color: var(--blue-primary);
      border-radius: var(--radius-pill);
      font-size: 0.75rem;
      font-weight: 600;
    }
    
    @media (max-width: 576px) {
      .list-card {
        flex-direction: column;
        text-align: center;
      }
      .list-actions {
        width: 100%;
      }
      .list-actions a {
        width: 100%;
        display: block;
      }
    }
  `]
})
export class SavedComponent {
  lang = inject(LanguageService);

  savedTherapists = [
    { id: '2', name: 'Dra. María Fernández', specialty: 'Terapia Cognitivo Conductual', isOnline: true, image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=400' }
  ];

  recommendedTherapists = [
    { id: '3', name: 'Lic. Carlos Gómez', specialty: 'Terapia de Pareja', isOnline: false, image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=400' },
    { id: '5', name: 'Lic. Javier Garza', specialty: 'Manejo de Estrés', isOnline: false, image: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=400' }
  ];
}
