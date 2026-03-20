import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <form [formGroup]="loginForm" (ngSubmit)="onSubmit()" class="flex flex-col space-y-6">
       <!-- Email Field -->
       <div class="relative group">
         <label class="block text-sm font-bold text-zinc-600 dark:text-zinc-400 mb-2 px-1">Seu E-mail</label>
         <input type="email" formControlName="email"
                placeholder="exemplo@gmail.com"
                class="w-full h-14 px-6 bg-zinc-50 dark:bg-zinc-800/50 border-2 border-transparent focus:border-indigo-600 dark:focus:border-indigo-500 rounded-2xl outline-none transition-all duration-300 font-medium text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-300 dark:placeholder:text-zinc-600">
         @if (loginForm.get('email')?.touched && loginForm.get('email')?.invalid) {
            <p class="text-xs text-red-500 font-bold mt-2 px-2 animate-bounce">Por favor, insira um e-mail válido.</p>
         }
       </div>

       <!-- Password Field -->
       <div class="relative group">
         <label class="block text-sm font-bold text-zinc-600 dark:text-zinc-400 mb-2 px-1">Sua Senha</label>
         <input type="password" formControlName="password"
                placeholder="••••••••"
                class="w-full h-14 px-6 bg-zinc-50 dark:bg-zinc-800/50 border-2 border-transparent focus:border-indigo-600 dark:focus:border-indigo-500 rounded-2xl outline-none transition-all duration-300 font-medium text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-300 dark:placeholder:text-zinc-600">
       </div>

       @if (errorMsg()) {
          <div class="bg-red-50 dark:bg-red-950/20 border-l-4 border-red-500 p-4 rounded-xl">
             <p class="text-sm text-red-700 dark:text-red-400 font-bold flex items-center gap-2">
               ⚠️ {{ errorMsg() }}
             </p>
          </div>
       }

       <button type="submit" 
               [disabled]="loginForm.invalid || isLoading()"
               class="w-full h-14 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed text-white text-lg font-black rounded-2xl shadow-xl shadow-indigo-600/20 active:scale-95 transition-all flex items-center justify-center space-x-3 mt-6">
         @if (isLoading()) {
            <span class="w-6 h-6 border-4 border-white border-t-transparent rounded-full animate-spin"></span>
            <span>Entrando...</span>
         } @else {
            <span>Fazer Login</span>
            <span class="text-xl">🚀</span>
         }
       </button>
       
       <div class="text-center pt-2">
         <p class="text-zinc-500 text-sm font-medium">Não tem uma conta? <a href="#" class="text-indigo-600 hover:underline font-bold">Cadastre-se</a></p>
       </div>
    </form>
  `,
  styles: []
})
export class LoginComponent {
  private readonly fb = inject(FormBuilder);
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  loginForm: FormGroup = this.fb.group({
    email: ['student@mentor.com', [Validators.required, Validators.email]],
    password: ['123456', [Validators.required, Validators.minLength(6)]]
  });

  isLoading = signal(false);
  errorMsg = signal<string | null>(null);

  onSubmit(): void {
    if (this.loginForm.valid) {
      this.isLoading.set(true);
      this.errorMsg.set(null);
      
      const { email, password } = this.loginForm.value;
      
      this.auth.login(email, password).subscribe({
        next: () => {
          this.router.navigate(['/dashboard']);
        },
        error: (err) => {
          this.errorMsg.set(err.message);
          this.isLoading.set(false);
        }
      });
    }
  }
}
