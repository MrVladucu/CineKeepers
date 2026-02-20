import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth';
import { FormsModule } from '@angular/forms'; // Imprescindible para el [(ngModel)]

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './register.html',
  styleUrl: './register.scss'
})
export class Register {
  private authService = inject(AuthService);
  private router = inject(Router);

  // Campos del formulario
  email = signal('');
  password = signal('');
  confirmPassword = signal('');
  errorMessage = signal('');

  // Validaciones (Check 2)
  isEmailValid = () => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.email());
  isPasswordLongEnough = () => this.password().length >= 6;
  doPasswordsMatch = () => this.password() === this.confirmPassword() && this.password() !== '';

  // El botón solo se habilita si todo es correcto
  isFormValid = () => this.isEmailValid() && this.isPasswordLongEnough() && this.doPasswordsMatch();

  async handleRegister() {
    if (!this.isFormValid()) return;

    try {
      await this.authService.register(this.email(), this.password());
      // Check 3: Redirigir tras éxito
      this.router.navigate(['/home']);
    } catch (error: any) {
      this.errorMessage.set(error.message || 'Error al registrar usuario');
    }
  }
}
