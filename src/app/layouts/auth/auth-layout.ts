import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-auth-layout',
  standalone: true,
  imports: [CommonModule, RouterOutlet],
  template: `
    <div class="min-h-screen bg-indigo-50 dark:bg-zinc-950 flex items-center justify-center p-6 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-indigo-100 via-white to-zinc-50 dark:from-indigo-950/20 dark:via-zinc-950 dark:to-zinc-950">
      <div class="w-full max-w-lg bg-white dark:bg-zinc-900/80 backdrop-blur-xl border border-white dark:border-zinc-800 rounded-[2.5rem] shadow-2xl p-10 mt-12 mb-12 transform hover:scale-[1.005] transition-transform duration-500">
        <div class="flex flex-col items-center mb-10 text-center">
           <div class="w-16 h-16 bg-indigo-600 rounded-3xl flex items-center justify-center -rotate-6 shadow-xl shadow-indigo-600/30 mb-6">
             <span class="text-white text-3xl font-black italic">M</span>
           </div>
           <h1 class="text-4xl font-extrabold text-zinc-900 dark:text-zinc-50 tracking-tight">Comece sua Jornada</h1>
           <p class="text-zinc-500 font-medium text-lg mt-2">Mentoria platform for tech enthusiasts</p>
        </div>
        
        <router-outlet></router-outlet>
      </div>
    </div>
  `,
  styles: []
})
export class AuthLayoutComponent {}
