import { inject } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.isAuthenticated()) {
    return true;
  }

  // Se não estiver autenticado, redireciona para login e guarda a URL pretendida
  router.navigate(['/auth/login'], { queryParams: { returnUrl: state.url } });
  return false;
};
