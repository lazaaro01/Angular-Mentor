import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Mentor } from '../../core/models/models';

@Component({
  selector: 'app-mentor-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 group">
      <div class="flex items-start space-x-4">
        <!-- Avatar Wrapper -->
        <div class="relative">
          <img [src]="mentor.avatarUrl" [alt]="mentor.name" 
               class="w-20 h-20 rounded-2xl object-cover ring-4 ring-indigo-50 dark:ring-indigo-950/30 group-hover:scale-105 transition-transform">
          <div class="absolute -bottom-2 -right-2 bg-indigo-600 text-white text-[10px] font-bold px-2 py-1 rounded-lg border-2 border-white dark:border-zinc-900 shadow-md">
            {{ mentor.rating }} ★
          </div>
        </div>

        <div class="flex-1 min-w-0">
          <h3 class="text-xl font-bold text-zinc-900 dark:text-zinc-100 truncate flex items-center gap-2">
            {{ mentor.name }}
            <span class="text-[10px] uppercase tracking-wider bg-emerald-100 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-400 px-2 py-0.5 rounded-full font-bold">
              {{ mentor.level }}
            </span>
          </h3>
          <p class="text-indigo-600 dark:text-indigo-400 font-medium text-sm mt-0.5 italic">
            {{ mentor.specialty }}
          </p>
          
          <div class="flex flex-wrap gap-1.5 mt-3">
            @for (cat of mentor.categories; track cat) {
               <span class="text-[11px] font-medium bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 px-2.5 py-1 rounded-lg shrink-0">
                 {{ cat }}
               </span>
            }
          </div>
        </div>
      </div>

      <div class="mt-6 pt-5 border-t border-zinc-100 dark:border-zinc-800/50 flex items-center justify-between">
         <div class="text-xs text-zinc-500 dark:text-zinc-500 font-medium">
           Invista em você <br/> 
           <span class="text-lg font-bold text-zinc-900 dark:text-zinc-100">R$ {{ mentor.pricePerHour }}</span> 
           <span class="text-zinc-400 font-normal">/hora</span>
         </div>
         <button (click)="select.emit(mentor)"
                 class="h-11 px-6 bg-indigo-600 hover:bg-indigo-700 active:scale-95 text-white text-sm font-bold rounded-2xl transition-all shadow-md shadow-indigo-200 dark:shadow-none">
           Agendar
         </button>
      </div>
    </div>
  `,
  styles: []
})
export class MentorCardComponent {
  @Input({ required: true }) mentor!: Mentor;
  @Output() select = new EventEmitter<Mentor>();
}
