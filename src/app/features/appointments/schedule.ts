import { Component, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AppointmentService } from '../../core/services/appointment.service';
import { AuthService } from '../../core/services/auth.service';
import { Appointment } from '../../core/models/models';

@Component({
  selector: 'app-schedule',
  standalone: true,
  imports: [CommonModule],
  template: `
    <header class="mb-12 animate-fade-in relative z-10">
       <div class="flex flex-col md:flex-row md:items-end justify-between gap-6">
         <div>
            <span class="text-indigo-600 font-black uppercase tracking-[0.3em] text-[10px] block mb-2 px-1">Seu Cronograma</span>
            <h2 class="text-4xl font-extrabold text-zinc-900 dark:text-zinc-50 tracking-tight leading-none">Minha Agenda</h2>
            <p class="text-zinc-500 font-medium text-lg mt-3 max-w-lg leading-relaxed">Gerencie todas as suas mentorias em um único lugar.</p>
         </div>
       </div>
    </header>

    <div class="space-y-6">
       @for (session of appointments(); track session.id) {
         <div class="bg-white dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 p-8 rounded-[2.5rem] flex items-center justify-between shadow-sm hover:shadow-xl transition-all duration-300 group">
           <div class="flex items-center gap-10">
              <!-- Date Badge -->
              <div class="flex items-center gap-6">
                 <div class="w-20 h-20 bg-zinc-50 dark:bg-zinc-800 rounded-3xl flex flex-col items-center justify-center border-l-8 border-indigo-600 shadow-md group-hover:scale-105 transition-transform duration-500">
                    <span class="text-xs uppercase font-black text-zinc-400 mb-1 leading-none">{{ session.date.split('-')[1] }}</span>
                    <span class="text-3xl font-black text-indigo-600 leading-none">{{ session.date.split('-')[2] }}</span>
                 </div>
                 <div class="h-12 w-[1px] bg-zinc-100 dark:bg-zinc-800 hidden md:block"></div>
                 <div class="hidden md:block">
                    <p class="text-xs font-black uppercase text-zinc-400 tracking-widest mb-1 italic">{{ getDayOfWeek(session.date) }}</p>
                    <p class="text-lg font-bold text-zinc-900 dark:text-zinc-100">🕒 {{ session.time }}</p>
                 </div>
              </div>

              <!-- Content -->
              <div class="max-w-md">
                 <h4 class="text-xl font-extrabold text-zinc-900 dark:text-zinc-50 mb-1 flex items-center gap-2">
                   {{ session.mentorName }}
                   <span class="text-[10px] py-1 px-3 bg-emerald-100 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 rounded-lg uppercase font-black tracking-widest">Ativa</span>
                 </h4>
                 <p class="text-sm font-medium text-zinc-500 leading-relaxed italic group-hover:text-zinc-700 dark:group-hover:text-zinc-300 transition-colors">"{{ session.topic }}"</p>
              </div>
           </div>

           <div class="flex items-center gap-3">
              <button (click)="onCancel(session.id)" 
                      class="h-14 px-6 bg-red-50 hover:bg-red-500 text-red-500 hover:text-white text-sm font-bold rounded-2xl transition-all shadow-sm active:scale-95 flex items-center gap-2">
                 <span>Cancelar</span>
                 <span class="text-xs">✕</span>
              </button>
              <button class="h-14 px-8 bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 text-sm font-bold rounded-2xl transition-all shadow-md hover:opacity-90 active:scale-95 border-b-4 border-zinc-700 dark:border-zinc-300">
                 Preparar Material
              </button>
           </div>
         </div>
       } @empty {
         <div class="bg-indigo-50 dark:bg-zinc-900/30 border-2 border-dashed border-indigo-200 dark:border-zinc-800 p-20 rounded-[3rem] text-center flex flex-col items-center justify-center">
            <div class="text-5xl mb-6 opacity-30 grayscale saturate-0 group-hover:grayscale-0 transition-all">📅</div>
            <h4 class="text-xl font-bold text-zinc-500 dark:text-zinc-400">Sua agenda está vazia no momento.</h4>
            <p class="text-zinc-400 mt-2 max-w-sm font-medium italic">As melhores oportunidades surgem de grandes conexões.</p>
         </div>
       }
    </div>
  `,
  styles: []
})
export class ScheduleComponent {
  private readonly appointmentService = inject(AppointmentService);
  private readonly auth = inject(AuthService);

  appointments = computed(() => {
    const user = this.auth.currentUser();
    if (!user) return [];
    return this.appointmentService.appointments().filter(a => a.studentId === user.id);
  });

  getDayOfWeek(dateStr: string): string {
    const days = ['Domingo', 'Segunda-feira', 'Terça-feira', 'Quarta-feira', 'Quinta-feira', 'Sexta-feira', 'Sábado'];
    const date = new Date(dateStr);
    return days[date.getDay()];
  }

  onCancel(id: string): void {
    if (confirm('Tem certeza que deseja cancelar esta sessão?')) {
      this.appointmentService.cancelAppointment(id).subscribe();
    }
  }
}
