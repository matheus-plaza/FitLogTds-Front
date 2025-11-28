import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth.service';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  
  // Não adiciona token em requisições de autenticação
  const authUrls = ['/auth/login', '/auth/google', '/users'];
  const isAuthRequest = authUrls.some(url => req.url.includes(url));
  
  if (isAuthRequest) {
    // Para requisições de autenticação, apenas adiciona Content-Type se necessário
    const cloned = req.clone({
      setHeaders: {
        'Content-Type': 'application/json'
      }
    });
    return next(cloned);
  }

  // Para outras requisições, adiciona o token se existir
  const token = authService.getToken();
  if (token) {
    const cloned = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    });
    return next(cloned);
  }

  return next(req);
};

