import { Injectable, signal, computed, inject } from '@angular/core';
import { Router } from '@angular/router';
import { StorageService } from './storage.service';
import { User, AuthResponse } from '../models/models';
import { Observable, of, tap, delay, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly router = inject(Router);
  private readonly storage = inject(StorageService);

  // Signal for the currentUser state
  private _currentUser = signal<User | null>(this.storage.getItem<User>('user'));

  // Public computed values derived from the user signal
  currentUser = computed(() => this._currentUser());
  isAuthenticated = computed(() => !!this._currentUser());

  // Simulating login - usually would call an API
  login(email: string, password: string): Observable<AuthResponse> {
    // Normal validation for demo
    if (email === 'student@mentor.com' && password === '123456') {
      const mockResult: AuthResponse = {
        token: 'fake-jwt-token-' + Math.random().toString(36).substring(7),
        user: {
          id: 'u-123',
          name: 'João Silva',
          email: 'student@mentor.com',
          role: 'student',
          bio: 'Estudante entusiasta de frontend.',
          completedSessions: 5,
          totalHoursed: 10,
          avatarUrl: 'https://i.pravatar.cc/150?u=u-123'
        }
      };

      return of(mockResult).pipe(
        delay(1000), // Simulate network delay
        tap(res => this.setSession(res))
      );
    }
    return throwError(() => new Error('Credenciais inválidas. Use student@mentor.com / 123456'));
  }

  logout(): void {
    this._currentUser.set(null);
    this.storage.removeItem('user');
    this.storage.removeItem('token');
    this.router.navigate(['/auth/login']);
  }

  private setSession(auth: AuthResponse): void {
    this._currentUser.set(auth.user);
    this.storage.setItem('user', auth.user);
    this.storage.setItem('token', auth.token);
  }
}
