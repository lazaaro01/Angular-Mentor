import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div class="min-h-screen bg-zinc-50 dark:bg-black text-zinc-900 dark:text-zinc-100 font-sans">
      <!-- Sidebar Desktop -->
      <aside class="fixed left-0 top-0 h-full w-72 bg-white dark:bg-zinc-950 border-r border-zinc-200 dark:border-zinc-800 shadow-xl z-50 transition-all duration-500">
        <div class="h-full flex flex-col p-6 space-y-8">
          <!-- App Logo -->
          <div class="flex items-center space-x-3 px-2 group">
             <div class="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center rotate-3 group-hover:rotate-12 transition-transform shadow-lg shadow-indigo-400/20">
               <span class="text-white font-black text-xl italic uppercase">M</span>
             </div>
             <div>
               <h1 class="text-xl font-extrabold tracking-tight">Mentoria<span class="text-indigo-600 dark:text-indigo-400">Hub</span></h1>
               <p class="text-[10px] text-zinc-500 font-bold uppercase tracking-widest leading-none">Acelere sua carreira</p>
             </div>
          </div>

          <!-- Navigation -->
          <nav class="flex-1 space-y-1.5 flex flex-col pt-4">
             <a routerLink="/dashboard" routerLinkActive="active" 
                class="flex items-center space-x-3 px-4 py-3.5 rounded-2xl font-bold text-zinc-500 hover:bg-indigo-50 dark:hover:bg-zinc-900 hover:text-indigo-600 transition-all [&.active]:bg-indigo-600 [&.active]:text-white">
                <span>🏠</span>
                <span>Dashboard</span>
             </a>
             <a routerLink="/mentors" routerLinkActive="active"
                class="flex items-center space-x-3 px-4 py-3.5 rounded-2xl font-bold text-zinc-500 hover:bg-indigo-50 dark:hover:bg-zinc-900 hover:text-indigo-600 transition-all [&.active]:bg-indigo-600 [&.active]:text-white">
                <span>👥</span>
                <span>Mentores</span>
             </a>
             <a routerLink="/schedule" routerLinkActive="active"
                class="flex items-center space-x-3 px-4 py-3.5 rounded-2xl font-bold text-zinc-500 hover:bg-indigo-50 dark:hover:bg-zinc-900 hover:text-indigo-600 transition-all [&.active]:bg-indigo-600 [&.active]:text-white">
                <span>📅</span>
                <span>Minha Agenda</span>
             </a>
          </nav>

          <!-- User Section Down -->
          @if (auth.currentUser(); as user) {
            <div class="pt-6 border-t border-zinc-100 dark:border-zinc-900/50 flex items-center justify-between group">
               <div class="flex items-center space-x-3">
                 <img [src]="user.avatarUrl || ''" class="w-10 h-10 rounded-xl object-cover ring-2 ring-transparent group-hover:ring-indigo-600/20 transition-all">
                 <div class="min-w-0">
                   <p class="text-sm font-bold truncate">{{ user.name }}</p>
                   <p class="text-[10px] text-zinc-500 font-medium truncate uppercase tracking-tighter">{{ user.role }}</p>
                 </div>
               </div>
               <button (click)="auth.logout()" class="p-2 hover:bg-red-50 dark:hover:bg-red-950/20 text-red-500 rounded-xl transition-colors">
                 🚪
               </button>
            </div>
          }
        </div>
      </aside>

      <!-- Main Content -->
      <main class="pl-72 min-h-screen pt-4 relative overflow-x-hidden">
        <div class="px-10 py-8 max-w-[1400px] mx-auto">
           <router-outlet></router-outlet>
        </div>
      </main>
    </div>
  `,
  styles: [`
    :host { display: block; }
  `]
})
export class MainLayoutComponent {
  readonly auth = inject(AuthService);
}
