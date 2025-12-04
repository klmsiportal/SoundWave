
import { Component, ChangeDetectionStrategy, inject, output, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FirebaseService } from '../../services/firebase.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LoginComponent {
  firebaseService = inject(FirebaseService);
  loginSuccess = output<void>();

  email = signal('');
  password = signal('');
  error = signal<string | null>(null);

  onEmailInput(event: Event) {
    this.email.set((event.target as HTMLInputElement).value);
  }

  onPasswordInput(event: Event) {
    this.password.set((event.target as HTMLInputElement).value);
  }

  async handleLogin() {
    this.error.set(null);
    if (!this.email() || !this.password()) {
        this.error.set('Please enter both email and password.');
        return;
    }
    try {
        await this.firebaseService.login(this.email(), this.password());
        this.loginSuccess.emit();
    } catch (err) {
        this.error.set('Failed to log in. Please check your credentials.');
    }
  }

  async handleSignup() {
    this.error.set(null);
    if (!this.email() || !this.password()) {
        this.error.set('Please enter both email and password.');
        return;
    }
    try {
        await this.firebaseService.signup(this.email(), this.password());
        this.loginSuccess.emit();
    } catch (err) {
        this.error.set('Failed to sign up.');
    }
  }
}
