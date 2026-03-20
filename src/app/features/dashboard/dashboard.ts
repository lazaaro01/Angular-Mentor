import { Component, inject, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../core/services/auth.service';
import { AppointmentService } from '../../core/services/appointment.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    @if (auth.currentUser(); as user) {
      <header class="mb-12 animate-fade-in">
         <div class="flex flex-col md:flex-row md:items-center justify-between gap-6">
           <div>
             <h2 class="text-4xl font-extrabold text-zinc-900 dark:text-zinc-50 tracking-tight leading-tight">
               Olá, <span class="text-indigo-600 dark:text-indigo-400 capitalize">{{ user.name.split(' ')[0] }}</span>! 👋
             </h2>
             <p class="text-zinc-500 font-medium text-lg mt-2">Pronto para dar o próximo passo na sua carreira?</p>
           </div>
           <div class="flex items-center space-x-3 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-2 pr-6 rounded-3xl shadow-sm">
              <img [src]="user.avatarUrl || ''" class="w-14 h-14 rounded-2xl object-cover ring-2 ring-indigo-50 dark:ring-indigo-950/30 shadow-md">
              <div>
                <p class="text-sm font-bold">{{ user.name }}</p>
                <p class="text-[10px] text-zinc-400 uppercase font-black tracking-widest">{{ user.email }}</p>
              </div>
           </div>
         </div>
      </header>

      <!-- Stats Grid -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
         <div class="bg-indigo-600 rounded-[2rem] p-8 text-white shadow-2xl shadow-indigo-400/20 group hover:scale-[1.02] transition-transform duration-300 relative overflow-hidden">
            <div class="absolute -right-4 -bottom-4 w-32 h-32 bg-indigo-500/20 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700"></div>
            <p class="text-indigo-100 font-bold uppercase tracking-wider text-xs mb-2">Mentorias Realizadas</p>
            <h3 class="text-5xl font-black">{{ user.completedSessions }}</h3>
            <p class="text-indigo-200 text-sm mt-4 font-medium italic">Sua evolução constante rumo ao sucesso.</p>
         </div>

         <div class="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-[2rem] p-8 shadow-sm group hover:border-indigo-600/30 transition-all duration-300">
            <p class="text-zinc-400 dark:text-zinc-500 font-bold uppercase tracking-wider text-xs mb-2">Total de Horas</p>
            <h3 class="text-5xl font-black text-zinc-900 dark:text-zinc-50 group-hover:text-indigo-600 transition-colors">{{ user.totalHoursed }}h</h3>
            <p class="text-zinc-500 text-sm mt-4 font-medium italic">Tempo investido no seu crescimento.</p>
         </div>

       <div class="bg-emerald-600 rounded-[2rem] p-8 text-white shadow-2xl shadow-emerald-400/20 group hover:scale-[1.02] transition-transform duration-300 relative overflow-hidden col-span-1 sm:col-span-2 lg:col-span-1">
          <div class="absolute -right-4 -bottom-4 w-32 h-32 bg-emerald-500/20 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700"></div>
          <p class="text-emerald-100 font-bold uppercase tracking-wider text-xs mb-2">Agendamentos Ativos</p>
          <h3 class="text-5xl font-black">{{ activeSessionsCount() }}</h3>
          <p class="text-emerald-200 text-sm mt-4 font-medium italic">Novas conexões e aprendizados à vista.</p>
       </div>
    </div>
    }

    <!-- Next Session Banner -->
    <section>
       <div class="flex items-baseline justify-between mb-6">
          <h3 class="text-2xl font-black text-zinc-900 dark:text-zinc-100 tracking-tight">Próximas Sessões</h3>
          <a routerLink="/schedule" class="text-indigo-600 dark:text-indigo-400 hover:underline font-bold text-sm">Ver agenda completa →</a>
       </div>

       @if (nextSessions().length > 0) {
         <div class="space-y-4">
           @for (session of nextSessions(); track session.id) {
             <div class="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-6 rounded-[2rem] flex items-center justify-between shadow-sm hover:shadow-md transition-shadow group">
               <div class="flex items-center gap-6">
                 <div class="w-16 h-16 bg-zinc-50 dark:bg-zinc-800 rounded-2xl flex flex-col items-center justify-center border-l-4 border-indigo-600 shadow-sm transition-transform group-hover:-rotate-3">
                   <span class="text-[10px] uppercase font-black text-zinc-400 leading-none mb-1">{{ session.date.split('-')[1] }}</span>
                   <span class="text-2xl font-black text-indigo-600 leading-none">{{ session.date.split('-')[2] }}</span>
                 </div>
                 <div>
                   <h4 class="text-lg font-bold text-zinc-900 dark:text-zinc-50">{{ session.mentorName }}</h4>
                   <p class="text-sm text-zinc-500 font-medium">Tópico: {{ session.topic || 'Não definido' }}</p>
                   <p class="text-xs text-indigo-600 dark:text-indigo-400 font-bold mt-1.5 uppercase tracking-tighter">🕒 {{ session.time }}</p>
                 </div>
               </div>
               <div class="hidden sm:block">
                 <span class="px-4 py-2 bg-indigo-50 dark:bg-indigo-950/20 text-indigo-700 dark:text-indigo-400 text-xs font-black uppercase rounded-xl tracking-wider">Aguardando</span>
               </div>
             </div>
           }
         </div>
       } @else {
         <div class="bg-zinc-100 dark:bg-zinc-900/50 border-2 border-dashed border-zinc-200 dark:border-zinc-800 p-12 rounded-[3rem] text-center flex flex-col items-center justify-center group animate-pulse-slow">
           <div class="text-5xl mb-6 grayscale group-hover:grayscale-0 transition-all duration-300">🔭</div>
           <h4 class="text-xl font-bold text-zinc-700 dark:text-zinc-300">Nenhum agendamento futuro</h4>
           <p class="text-zinc-500 mt-2 max-w-sm font-medium">Que tal buscar um mentor agora mesmo e acelerar seu aprendizado?</p>
           <button routerLink="/mentors" class="mt-8 px-8 h-14 bg-indigo-600 hover:bg-indigo-700 text-white font-black rounded-2xl shadow-xl shadow-indigo-600/20 active:scale-95 transition-all">
             Buscar Mentores 🚀
           </button>
         </div>
       }
    </section>
  `,
  styles: [`
    .animate-bounce-slow { animation: bounce 3s infinite; }
    .animate-pulse-slow { animation: pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite; }
  `]
})
export class DashboardComponent {
  readonly auth = inject(AuthService);
  private readonly appointmentService = inject(AppointmentService);

  activeSessionsCount = computed(() => this.appointmentService.appointments().length);
  nextSessions = computed(() => this.appointmentService.appointments().slice(0, 3));
}
