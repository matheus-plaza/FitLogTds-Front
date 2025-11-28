import { Component, AfterViewInit, ChangeDetectorRef } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../../core/services/auth.service';

declare var google: any;

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements AfterViewInit {
  loginForm: FormGroup;
  loading = false;
  error = '';

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    });
    
    this.loadGoogleScript();
  }

  ngAfterViewInit(): void {
    // Aguarda um pouco para garantir que o DOM está pronto
    setTimeout(() => {
      if (typeof google !== 'undefined') {
        this.initializeGoogleSignIn();
      }
    }, 500);
  }

  onSubmit(): void {
    if (this.loginForm.valid) {
      this.loading = true;
      this.error = '';

      const credentials = this.loginForm.value;
      console.log('Submitting login form:', credentials);

      this.authService.login(credentials).subscribe({
        next: (response) => {
          console.log('Login successful, navigating to dashboard');
          this.router.navigate(['/dashboard']);
        },
        error: (err) => {
          console.error('Login component error:', err);
          if (err.status === 401 || err.status === 403) {
            this.error = 'Email ou senha inválidos';
          } else if (err.status === 0) {
            this.error = 'Erro de conexão. Verifique se o servidor está rodando em http://localhost:8080';
          } else if (err.status === 404) {
            this.error = 'Endpoint não encontrado. Verifique a URL da API.';
          } else {
            this.error = err.error?.message || `Erro ao fazer login (${err.status || 'desconhecido'}). Verifique o console.`;
          }
          this.loading = false;
        }
      });
    } else {
      console.log('Form is invalid:', this.loginForm.errors);
    }
  }

  goToRegister(): void {
    this.router.navigate(['/register']);
  }

  loadGoogleScript(): void {
    if (typeof google !== 'undefined') {
      // Se já está carregado, aguarda o DOM estar pronto
      setTimeout(() => this.initializeGoogleSignIn(), 100);
      return;
    }

    // Verifica se o script já existe
    const existingScript = document.querySelector('script[src="https://accounts.google.com/gsi/client"]');
    if (existingScript) {
      existingScript.addEventListener('load', () => {
        setTimeout(() => this.initializeGoogleSignIn(), 100);
      });
      return;
    }

    const script = document.createElement('script');
    script.src = 'https://accounts.google.com/gsi/client';
    script.async = true;
    script.defer = true;
    script.onload = () => {
      if (typeof google !== 'undefined') {
        setTimeout(() => this.initializeGoogleSignIn(), 100);
      }
    };
    document.head.appendChild(script);
  }

  initializeGoogleSignIn(): void {
    if (typeof google === 'undefined') return;

    const buttonContainer = document.getElementById('google-signin-button');
    if (!buttonContainer) {
      console.warn('Google sign-in button container not found');
      return;
    }

    // Limpa o container antes de renderizar
    buttonContainer.innerHTML = '';

    google.accounts.id.initialize({
      client_id: '870642638434-tmj6b015q6t07elp2cpdp6a05mivbaj6.apps.googleusercontent.com',
      callback: (response: any) => this.handleGoogleSignIn(response)
    });

    // Renderiza o botão do Google
    try {
      google.accounts.id.renderButton(buttonContainer, {
        type: 'standard',
        theme: 'outline',
        size: 'large',
        text: 'signin_with',
        width: '100%'
      });
    } catch (error) {
      console.error('Error rendering Google button:', error);
    }
  }

  loginWithGoogle(): void {
    this.loading = true;
    this.error = '';

    if (typeof google === 'undefined') {
      this.error = 'Erro ao carregar Google Sign-In. Recarregue a página.';
      this.loading = false;
      return;
    }

    // Usa o Google One Tap ou Sign In Button
    // Isso retorna um ID Token (credential) que é o que o backend precisa
    google.accounts.id.prompt((notification: any) => {
      if (notification.isNotDisplayed() || notification.isSkippedMoment()) {
        // Se o One Tap não aparecer, tenta usar o popup
        google.accounts.oauth2.initTokenClient({
          client_id: '870642638434-tmj6b015q6t07elp2cpdp6a05mivbaj6.apps.googleusercontent.com',
          scope: 'openid email profile',
          callback: async (response: any) => {
            if (response.access_token) {
              // Com o access_token, precisamos obter o ID Token
              // Mas a melhor forma é usar o Sign In Button que retorna o ID Token diretamente
              this.error = 'Por favor, use o botão de login com Google abaixo';
              this.loading = false;
            }
          }
        }).requestAccessToken();
      }
    });
  }

  handleGoogleSignIn(response: any): void {
    console.log('Google Sign-In response received');
    if (response.credential) {
      // response.credential é o ID Token que o backend precisa
      this.handleGoogleToken(response.credential);
    } else {
      this.error = 'Erro ao obter credenciais do Google';
      this.loading = false;
    }
  }

  handleGoogleToken(token: string): void {
    console.log('Handling Google token');
    this.authService.loginWithGoogle(token).subscribe({
      next: (response) => {
        console.log('Google login successful, navigating to dashboard');
        this.router.navigate(['/dashboard']);
      },
      error: (err) => {
        console.error('Google login component error:', err);
        if (err.status === 401 || err.status === 403) {
          this.error = 'Falha na autenticação com Google';
        } else if (err.status === 0) {
          this.error = 'Erro de conexão. Verifique se o servidor está rodando em http://localhost:8080';
        } else if (err.status === 404) {
          this.error = 'Endpoint não encontrado. Verifique a URL da API.';
        } else {
          this.error = err.error?.message || `Erro ao fazer login com Google (${err.status || 'desconhecido'}). Verifique o console.`;
        }
        this.loading = false;
      }
    });
  }
}

