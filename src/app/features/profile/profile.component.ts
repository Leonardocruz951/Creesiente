import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { LanguageService } from '../../core/services/language.service';
import { THERAPISTS_MOCK_DATA, Therapist } from '../../core/data/therapists.data';

@Component({
  selector: 'app-profile',
  standalone: true,
  template: `
    <div class="container profile-container">
      @if (therapist) {
        <div class="profile-header card">
          <div class="profile-image">
            <img [src]="therapist.image" [alt]="therapist.name">
          </div>
          <div class="profile-title-area">
            <h1 class="profile-name">{{ therapist.name }}</h1>
            <p class="profile-specialty">{{ lang.translate(therapist.specialtyId) }}</p>
            <div class="profile-badges">
              <span class="badge mode-badge">{{ therapist.isOnline ? lang.translate('dashboard.online') : lang.translate('dashboard.presencial') }}</span>
              <span class="badge zone-badge">
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                {{ lang.translate(therapist.zoneId) }}
              </span>
            </div>
          </div>
          <div class="profile-actions">
            <button class="btn-primary contact-btn" (click)="contact()">
              {{ lang.translate('profile.contact') }}
            </button>
            <button class="btn-secondary save-btn">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/></svg>
            </button>
          </div>
        </div>

        <div class="profile-content">
          <div class="main-column">
            <div class="card info-section">
              <h2>{{ lang.translate('profile.studies') }}</h2>
              <ul class="studies-list">
                @for (study of therapist.studies; track study) {
                  <li>
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>
                    {{ study }}
                  </li>
                }
              </ul>
            </div>

            <div class="card info-section">
              <h2>{{ lang.translate('profile.specialties') }}</h2>
              <div class="specialties-tags">
                <span class="tag">{{ lang.translate(therapist.specialtyId) }}</span>
              </div>
            </div>
          </div>

          <div class="side-column">
            <div class="card info-section">
              <h2>{{ lang.translate('profile.reviews') }}</h2>
              <div class="reviews-list">
                @for (review of therapist.reviews; track review.id) {
                  <div class="review-item">
                    <div class="stars">
                      ★★★★★
                    </div>
                    <p class="review-text">"{{ review.text }}"</p>
                    <p class="review-author">- {{ review.author }}</p>
                  </div>
                }
              </div>
            </div>
          </div>
        </div>
      } @else {
        <div class="loading">Cargando perfil...</div>
      }
    </div>
  `,
  styles: [`
    .profile-container {
      max-width: 1000px;
    }
    
    .profile-header {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: var(--spacing-lg);
      margin-bottom: var(--spacing-xl);
      text-align: center;
    }
    
    @media (min-width: 768px) {
      .profile-header {
        flex-direction: row;
        text-align: left;
        align-items: flex-start;
      }
    }
    
    .profile-image {
      width: 150px;
      height: 150px;
      border-radius: 50%;
      overflow: hidden;
      border: 4px solid var(--blue-light);
      flex-shrink: 0;
    }
    
    .profile-image img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    
    .profile-title-area {
      flex: 1;
    }
    
    .profile-name {
      color: var(--navy);
      font-size: 2rem;
      font-weight: 800;
      margin-bottom: 8px;
    }
    
    .profile-specialty {
      font-size: 1.25rem;
      color: var(--blue-primary);
      margin-bottom: 16px;
    }
    
    .profile-badges {
      display: flex;
      gap: 12px;
      justify-content: center;
      flex-wrap: wrap;
    }
    
    @media (min-width: 768px) {
      .profile-badges {
        justify-content: flex-start;
      }
    }
    
    .badge {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 6px 12px;
      border-radius: var(--radius-pill);
      font-size: 0.875rem;
      font-weight: 600;
    }
    
    .mode-badge {
      background-color: var(--blue-light);
      color: var(--blue-primary);
    }
    
    .zone-badge {
      background-color: #F1F5F9;
      color: var(--text-muted);
    }
    
    .profile-actions {
      display: flex;
      gap: 12px;
      width: 100%;
    }
    
    @media (min-width: 768px) {
      .profile-actions {
        width: auto;
        flex-direction: column;
      }
    }
    
    .contact-btn {
      flex: 1;
      font-size: 1.125rem;
      padding: 1rem 2rem;
    }
    
    .save-btn {
      padding: 1rem;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    
    .profile-content {
      display: grid;
      grid-template-columns: 1fr;
      gap: var(--spacing-lg);
    }
    
    @media (min-width: 992px) {
      .profile-content {
        grid-template-columns: 2fr 1fr;
      }
    }
    
    .info-section {
      margin-bottom: var(--spacing-lg);
    }
    
    .info-section h2 {
      color: var(--navy);
      margin-bottom: var(--spacing-md);
      font-size: 1.25rem;
      border-bottom: 2px solid var(--blue-light);
      padding-bottom: 8px;
    }
    
    .studies-list {
      list-style: none;
    }
    
    .studies-list li {
      display: flex;
      align-items: flex-start;
      gap: 12px;
      margin-bottom: 12px;
      color: var(--text-dark);
      line-height: 1.4;
    }
    
    .studies-list svg {
      color: var(--blue-primary);
      flex-shrink: 0;
      margin-top: 2px;
    }
    
    .specialties-tags {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }
    
    .tag {
      background-color: var(--bg-light);
      border: 1px solid var(--blue-light);
      color: var(--navy);
      padding: 6px 16px;
      border-radius: var(--radius-pill);
      font-size: 0.875rem;
      font-weight: 500;
    }
    
    .reviews-list {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }
    
    .review-item {
      padding-bottom: 16px;
      border-bottom: 1px solid var(--bg-light);
    }
    
    .review-item:last-child {
      border-bottom: none;
      padding-bottom: 0;
    }
    
    .stars {
      color: #F59E0B;
      letter-spacing: 2px;
      margin-bottom: 8px;
    }
    
    .review-text {
      font-style: italic;
      color: var(--text-dark);
      margin-bottom: 8px;
    }
    
    .review-author {
      font-size: 0.875rem;
      color: var(--text-muted);
      font-weight: 500;
    }
  `]
})
export class ProfileComponent implements OnInit {
  lang = inject(LanguageService);
  route = inject(ActivatedRoute);

  therapist: Therapist | null = null;

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      this.therapist = THERAPISTS_MOCK_DATA.find(t => t.id === id) || THERAPISTS_MOCK_DATA[0];
    });
  }

  contact() {
    alert('Función de contacto simulada. En desarrollo.');
  }
}
