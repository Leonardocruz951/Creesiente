import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LanguageService } from '../../core/services/language.service';
import { THERAPISTS_MOCK_DATA, Therapist } from '../../core/data/therapists.data';

/**
 * DashboardComponent:
 * Vista protegida principal después de iniciar sesión.
 * 
 * Funcionalidades:
 * - Muestra el listado completo de terapeutas provenientes de los Mock Data.
 * - Permite filtrar dinámicamente terapeutas usando un menú desplegable por "Zona".
 * - Utiliza Angular Signals (selectedZone y filteredTherapists) para reactividad inmediata sin necesidad de llamadas complejas.
 * - Traduce todo el contenido expuesto a través de LanguageService.
 */
@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="container">
      <div class="page-header">
        <h1 class="page-title">{{ lang.translate('dashboard.search') }}</h1>
        <p class="page-subtitle">{{ lang.translate('home.sub') }}</p>
        
        <div class="search-actions">
          <div class="filter-group">
            <select class="form-control zone-select" (change)="onZoneChange($event)">
              <option value="">{{ lang.translate('zone.all') }}</option>
              <option value="zone.san_pedro">{{ lang.translate('zone.san_pedro') }}</option>
              <option value="zone.cumbres">{{ lang.translate('zone.cumbres') }}</option>
              <option value="zone.carretera">{{ lang.translate('zone.carretera') }}</option>
              <option value="zone.santa_catarina">{{ lang.translate('zone.santa_catarina') }}</option>
              <option value="zone.centro">{{ lang.translate('zone.centro') }}</option>
            </select>
          </div>
          <button class="btn-primary search-btn">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
            {{ lang.translate('dashboard.search') }}
          </button>
        </div>
      </div>

      <div class="therapists-grid">
        @for (therapist of filteredTherapists(); track therapist.id) {
          <div class="card therapist-card">
            <div class="therapist-image">
              <img [src]="therapist.image" [alt]="therapist.name">
              <span class="mode-badge" [class.online]="therapist.isOnline">
                {{ therapist.isOnline ? lang.translate('dashboard.online') : lang.translate('dashboard.presencial') }}
              </span>
            </div>
            <div class="therapist-info">
              <h3>{{ therapist.name }}</h3>
              <p class="specialty">{{ lang.translate(therapist.specialtyId) }}</p>
              <p class="zone">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                {{ lang.translate(therapist.zoneId) }}
              </p>
              <div class="card-actions">
                <a [routerLink]="['/profile', therapist.id]" class="btn-secondary">{{ lang.translate('dashboard.view_profile') }}</a>
              </div>
            </div>
          </div>
        } @empty {
          <div class="empty-state">
            <p>No se encontraron terapeutas en esta zona.</p>
          </div>
        }
      </div>
    </div>
  `,
  styles: [`
    .search-actions {
      display: flex;
      gap: 16px;
      justify-content: center;
      margin-top: var(--spacing-lg);
      max-width: 600px;
      margin-left: auto;
      margin-right: auto;
    }
    
    .zone-select {
      min-width: 200px;
    }
    
    .therapists-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
      gap: var(--spacing-lg);
      margin-top: var(--spacing-xl);
    }
    
    .therapist-card {
      padding: 0;
      overflow: hidden;
      display: flex;
      flex-direction: column;
    }
    
    .therapist-image {
      position: relative;
      height: 200px;
    }
    
    .therapist-image img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    
    .mode-badge {
      position: absolute;
      top: 12px;
      right: 12px;
      padding: 4px 12px;
      border-radius: var(--radius-pill);
      font-size: 0.75rem;
      font-weight: 700;
      background-color: var(--white);
      color: var(--navy);
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }
    
    .mode-badge.online {
      background-color: var(--blue-primary);
      color: var(--white);
    }
    
    .therapist-info {
      padding: var(--spacing-md);
      display: flex;
      flex-direction: column;
      flex: 1;
    }
    
    .therapist-info h3 {
      margin-bottom: 4px;
      color: var(--navy);
    }
    
    .specialty {
      color: var(--blue-primary);
      font-weight: 500;
      margin-bottom: 12px;
    }
    
    .zone {
      display: flex;
      align-items: center;
      gap: 6px;
      color: var(--text-muted);
      font-size: 0.875rem;
      margin-bottom: var(--spacing-md);
    }
    
    .card-actions {
      margin-top: auto;
      display: flex;
      gap: 8px;
    }
    
    .card-actions .btn-secondary {
      flex: 1;
      text-align: center;
    }
    
    .empty-state {
      grid-column: 1 / -1;
      text-align: center;
      padding: var(--spacing-xl);
      color: var(--text-muted);
      background: var(--white);
      border-radius: var(--radius-soft);
      border: 1px dashed var(--blue-light);
    }
  `]
})
export class DashboardComponent {
  lang = inject(LanguageService);
  
  selectedZone = signal<string>('');

  therapists: Therapist[] = THERAPISTS_MOCK_DATA;

  filteredTherapists = () => {
    if (!this.selectedZone()) return this.therapists;
    return this.therapists.filter(t => t.zoneId === this.selectedZone());
  };

  onZoneChange(event: Event) {
    const select = event.target as HTMLSelectElement;
    this.selectedZone.set(select.value);
  }
}
