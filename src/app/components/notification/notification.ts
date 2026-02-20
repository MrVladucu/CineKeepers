import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-notification',
  standalone: true,
  template: `
    @if (message()) {
      <div class="toast" [class.show]="message()">
        {{ message() }}
      </div>
    }
  `,
  styleUrl: './notification.scss'
})
export class Notification {
  message = signal<string | null>(null);

  show(msg: string) {
    this.message.set(msg);
    setTimeout(() => this.message.set(null), 3000); // Se oculta tras 3 segundos
  }
}
