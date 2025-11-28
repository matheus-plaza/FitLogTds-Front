import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, tap, catchError, throwError } from 'rxjs';
import { Router } from '@angular/router';
import { User, LoginRequest, RegisterRequest } from '../models/user.model';
import { decodeJwt, JwtPayload } from '../utils/jwt.util';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'http://localhost:8080';
  private currentUserSubject = new BehaviorSubject<User | null>(null);
  public currentUser$ = this.currentUserSubject.asObservable();

  constructor(
    private http: HttpClient,
    private router: Router
  ) {
    this.loadUserFromStorage();
  }

  private loadUserFromStorage(): void {
    const token = localStorage.getItem('token');
    if (token) {
      const payload = decodeJwt(token);
      if (payload && this.isTokenValid(payload)) {
        const user: User = {
          sub: payload.sub,
          email: payload.sub,
          name: payload.sub.split('@')[0] // Fallback para nome
        };
        this.currentUserSubject.next(user);
      } else {
        this.logout();
      }
    }
  }

  private isTokenValid(payload: JwtPayload): boolean {
    if (!payload.exp) return false;
    const expirationDate = new Date(payload.exp * 1000);
    return expirationDate > new Date();
  }

  private extractUserFromToken(token: string): User | null {
    const payload = decodeJwt(token);
    if (!payload) return null;

    return {
      sub: payload.sub,
      email: payload.sub,
      name: payload.sub.split('@')[0]
    };
  }

  login(credentials: LoginRequest): Observable<any> {
    console.log('Attempting login with:', { email: credentials.email });
    return this.http.post<{ token: string }>(`${this.apiUrl}/auth/login`, credentials, {
      headers: {
        'Content-Type': 'application/json'
      }
    }).pipe(
      tap(response => {
        console.log('Login response:', response);
        if (response.token) {
          localStorage.setItem('token', response.token);
          const user = this.extractUserFromToken(response.token);
          if (user) {
            this.currentUserSubject.next(user);
          }
        }
      }),
      catchError(error => {
        console.error('Login error details:', {
          status: error.status,
          statusText: error.statusText,
          error: error.error,
          message: error.message,
          url: error.url
        });
        return throwError(() => error);
      })
    );
  }

  loginWithGoogle(googleToken: string): Observable<any> {
    console.log('Attempting Google login');
    return this.http.post<{ token: string }>(`${this.apiUrl}/auth/google`, { token: googleToken }, {
      headers: {
        'Content-Type': 'application/json'
      }
    }).pipe(
      tap(response => {
        console.log('Google login response:', response);
        if (response.token) {
          localStorage.setItem('token', response.token);
          const user = this.extractUserFromToken(response.token);
          if (user) {
            this.currentUserSubject.next(user);
          }
        }
      }),
      catchError(error => {
        console.error('Google login error details:', {
          status: error.status,
          statusText: error.statusText,
          error: error.error,
          message: error.message,
          url: error.url
        });
        return throwError(() => error);
      })
    );
  }

  register(data: RegisterRequest): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/users`, data).pipe(
      catchError(error => {
        console.error('Register error:', error);
        return throwError(() => error);
      })
    );
  }

  logout(): void {
    localStorage.removeItem('token');
    this.currentUserSubject.next(null);
    this.router.navigate(['/login']);
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  isAuthenticated(): boolean {
    const token = this.getToken();
    if (!token) return false;
    
    const payload = decodeJwt(token);
    if (!payload) return false;
    
    return this.isTokenValid(payload);
  }
}

