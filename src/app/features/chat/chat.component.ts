import { Component, inject } from '@angular/core';
import { LanguageService } from '../../core/services/language.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-chat',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="container chat-container">
      <div class="chat-layout card">
        <div class="chat-sidebar">
          <div class="chat-sidebar-header">
            <h3>{{ lang.translate('chat.messages') }}</h3>
          </div>
          <div class="chat-contacts">
            <div class="contact-item active">
              <img src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=100" alt="Dr. Roberto" class="contact-avatar">
              <div class="contact-info">
                <h4>Dr. Roberto Sánchez</h4>
                <p>Cita programada: Jueves 15</p>
              </div>
            </div>
          </div>
        </div>
        
        <div class="chat-main">
          <div class="chat-header">
            <img src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=100" alt="Dr. Roberto" class="contact-avatar">
            <div>
              <h3>Dr. Roberto Sánchez</h3>
              <span class="status online">{{ lang.translate('chat.online') }}</span>
            </div>
          </div>
          
          <div class="chat-messages">
            <div class="message received">
              <p>Hola, ¿cómo te encuentras hoy? Te recuerdo que nuestra sesión es este jueves a las 4:00 PM.</p>
              <span class="time">10:30 AM</span>
            </div>
            
            <div class="message sent">
              <p>Hola Dr. Roberto, muchas gracias. Todo bien, ahí estaré puntual.</p>
              <span class="time">10:35 AM</span>
            </div>
            
            <div class="message received">
              <p>Perfecto. Si necesitas cambiar el horario, avísame con 24 horas de anticipación.</p>
              <span class="time">10:38 AM</span>
            </div>
            
            @for (msg of newMessages; track $index) {
              <div class="message sent">
                <p>{{ msg }}</p>
                <span class="time">Ahora</span>
              </div>
            }
          </div>
          
          <div class="chat-input-area">
            <form (ngSubmit)="sendMessage()" class="chat-form">
              <input type="text" class="form-control" [placeholder]="lang.translate('chat.placeholder')" [(ngModel)]="messageText" name="messageText" autocomplete="off">
              <button type="submit" class="btn-primary send-btn" [disabled]="!messageText.trim()">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .chat-container {
      height: calc(100vh - 120px);
      max-height: 800px;
    }
    
    .chat-layout {
      display: flex;
      height: 100%;
      padding: 0;
      overflow: hidden;
    }
    
    .chat-sidebar {
      width: 300px;
      border-right: 1px solid var(--blue-light);
      display: none;
      flex-direction: column;
    }
    
    @media (min-width: 768px) {
      .chat-sidebar {
        display: flex;
      }
    }
    
    .chat-sidebar-header {
      padding: var(--spacing-md);
      border-bottom: 1px solid var(--blue-light);
    }
    
    .chat-sidebar-header h3 {
      color: var(--navy);
      font-size: 1.125rem;
    }
    
    .chat-contacts {
      flex: 1;
      overflow-y: auto;
    }
    
    .contact-item {
      display: flex;
      align-items: center;
      padding: var(--spacing-md);
      gap: 12px;
      cursor: pointer;
      border-bottom: 1px solid var(--bg-light);
      transition: background-color 0.2s;
    }
    
    .contact-item:hover {
      background-color: var(--bg-light);
    }
    
    .contact-item.active {
      background-color: var(--blue-light);
    }
    
    .contact-avatar {
      width: 48px;
      height: 48px;
      border-radius: 50%;
      object-fit: cover;
    }
    
    .contact-info h4 {
      color: var(--navy);
      font-size: 0.95rem;
      margin-bottom: 4px;
    }
    
    .contact-info p {
      color: var(--text-muted);
      font-size: 0.8rem;
    }
    
    .chat-main {
      flex: 1;
      display: flex;
      flex-direction: column;
    }
    
    .chat-header {
      padding: var(--spacing-md);
      border-bottom: 1px solid var(--blue-light);
      display: flex;
      align-items: center;
      gap: 12px;
    }
    
    .chat-header h3 {
      color: var(--navy);
      font-size: 1.125rem;
      margin-bottom: 2px;
    }
    
    .status.online {
      color: #10B981;
      font-size: 0.8rem;
      font-weight: 500;
      display: flex;
      align-items: center;
      gap: 4px;
    }
    
    .status.online::before {
      content: '';
      display: inline-block;
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background-color: #10B981;
    }
    
    .chat-messages {
      flex: 1;
      padding: var(--spacing-md);
      overflow-y: auto;
      display: flex;
      flex-direction: column;
      gap: 16px;
      background-color: var(--bg-light);
    }
    
    .message {
      max-width: 75%;
      display: flex;
      flex-direction: column;
    }
    
    .message p {
      padding: 12px 16px;
      border-radius: 16px;
      line-height: 1.4;
      font-size: 0.95rem;
    }
    
    .time {
      font-size: 0.75rem;
      color: var(--text-muted);
      margin-top: 4px;
    }
    
    .message.received {
      align-self: flex-start;
    }
    
    .message.received p {
      background-color: var(--white);
      color: var(--text-dark);
      border: 1px solid var(--blue-light);
      border-bottom-left-radius: 4px;
    }
    
    .message.received .time {
      margin-left: 8px;
    }
    
    .message.sent {
      align-self: flex-end;
    }
    
    .message.sent p {
      background-color: var(--blue-primary);
      color: var(--white);
      border-bottom-right-radius: 4px;
    }
    
    .message.sent .time {
      align-self: flex-end;
      margin-right: 8px;
    }
    
    .chat-input-area {
      padding: var(--spacing-md);
      border-top: 1px solid var(--blue-light);
    }
    
    .chat-form {
      display: flex;
      gap: 12px;
    }
    
    .chat-form .form-control {
      flex: 1;
      border-radius: var(--radius-pill);
      padding-left: 20px;
    }
    
    .send-btn {
      width: 46px;
      height: 46px;
      border-radius: 50%;
      padding: 0;
      flex-shrink: 0;
    }
    
    .send-btn:disabled {
      background-color: var(--text-muted);
      cursor: not-allowed;
      transform: none;
      box-shadow: none;
    }
  `]
})
export class ChatComponent {
  lang = inject(LanguageService);
  
  messageText = '';
  newMessages: string[] = [];

  sendMessage() {
    if (this.messageText.trim()) {
      this.newMessages.push(this.messageText);
      this.messageText = '';
    }
  }
}
