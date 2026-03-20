import { Component, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MentorService } from '../../core/services/mentor.service';
import { MentorCardComponent } from '../../shared/components/mentor-card';
import { Mentor } from '../../core/models/models';
import { Router } from '@angular/router';

@Component({
  selector: 'app-mentors',
  standalone: true,
  imports: [CommonModule, MentorCardComponent],
  template: `
    <header class="mb-12 animate-fade-in relative z-10">
       <div class="flex flex-col md:flex-row md:items-end justify-between gap-6">
         <div>
            <h2 class="text-4xl font-extrabold text-zinc-900 dark:text-zinc-50 tracking-tighter leading-none mb-3">Escolha seu Mentor</h2>
            <p class="text-zinc-500 font-medium text-lg max-w-lg leading-relaxed">Conecte-se com especialistas que vivem os desafios do mercado real todos os dias.</p>
         </div>
       </div>

       <!-- Filters -->
       <div class="mt-10 flex flex-wrap items-center gap-3">
          <button (click)="filterBy('All')" [class.active]="selectedCategory() === 'All'"
                  class="px-6 h-12 rounded-2xl font-bold transition-all border-2 border-transparent bg-white dark:bg-zinc-900 text-zinc-500 hover:text-indigo-600 [&.active]:bg-indigo-600 [&.active]:text-white shadow-sm [&.active]:shadow-lg [&.active]:shadow-indigo-400/20">
            Todos
          </button>
          <button (click)="filterBy('Angular')" [class.active]="selectedCategory() === 'Angular'"
                  class="px-6 h-12 rounded-2xl font-bold transition-all border-2 border-transparent bg-white dark:bg-zinc-900 text-zinc-500 hover:text-indigo-600 [&.active]:bg-indigo-600 [&.active]:text-white shadow-sm [&.active]:shadow-lg [&.active]:shadow-indigo-400/20">
            Angular
          </button>
          <button (click)="filterBy('Node.js')" [class.active]="selectedCategory() === 'Node.js'"
                  class="px-6 h-12 rounded-2xl font-bold transition-all border-2 border-transparent bg-white dark:bg-zinc-900 text-zinc-500 hover:text-indigo-600 [&.active]:bg-indigo-600 [&.active]:text-white shadow-sm [&.active]:shadow-lg [&.active]:shadow-indigo-400/20">
            Backend
          </button>
          <button (click)="filterBy('UI')" [class.active]="selectedCategory() === 'UI'"
                  class="px-6 h-12 rounded-2xl font-bold transition-all border-2 border-transparent bg-white dark:bg-zinc-900 text-zinc-500 hover:text-indigo-600 [&.active]:bg-indigo-600 [&.active]:text-white shadow-sm [&.active]:shadow-lg [&.active]:shadow-indigo-400/20">
            Design
          </button>
       </div>
    </header>

    <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 relative z-0">
       @for (mentor of filteredMentors(); track mentor.id) {
         <app-mentor-card [mentor]="mentor" (select)="onSelectMentor($event)"></app-mentor-card>
       } @empty {
         <div class="col-span-full bg-white border-2 border-dashed border-zinc-200 p-20 rounded-[3rem] text-center">
            <h4 class="text-xl font-bold text-zinc-400">Nenhum mentor encontrado nesta categoria.</h4>
         </div>
       }
    </div>
  `,
  styles: []
})
export class MentorsListComponent {
  private readonly mentorService = inject(MentorService);
  private readonly router = inject(Router);

  selectedCategory = signal<string>('All');
  
  filteredMentors = computed(() => {
    const category = this.selectedCategory();
    const mentors = this.mentorService.mentorsList();
    
    if (category === 'All') return mentors;
    return mentors.filter(m => m.categories.includes(category));
  });

  filterBy(cat: string): void {
    this.selectedCategory.set(cat);
  }

  onSelectMentor(mentor: Mentor): void {
    // Redireciona para o agendamento
    this.router.navigate(['/mentors/book', mentor.id]);
  }
}
