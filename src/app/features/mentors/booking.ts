import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { MentorService } from '../../core/services/mentor.service';
import { AuthService } from '../../core/services/auth.service';
import { AppointmentService } from '../../core/services/appointment.service';
import { Mentor, Appointment } from '../../core/models/models';

@Component({
  selector: 'app-booking',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="max-w-[1200px] mx-auto animate-fade-in relative z-10 pb-20">
       <div class="flex items-center gap-4 mb-10">
          <button (click)="goBack()" class="w-12 h-12 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 flex items-center justify-center hover:scale-110 active:scale-95 transition-all text-xl">←</button>
          <h2 class="text-3xl font-black text-zinc-900 dark:text-zinc-50 tracking-tight">Agendar Sessão</h2>
       </div>

       @if (mentor()) {
          <div class="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
             <!-- Mentor Sidebar Info -->
             <div class="bg-indigo-600 rounded-[2.5rem] p-10 text-white shadow-2xl shadow-indigo-400/20 text-center relative overflow-hidden group">
                <div class="relative z-10">
                  <img [src]="mentor()?.avatarUrl" class="w-32 h-32 rounded-3xl mx-auto mb-6 object-cover border-4 border-white transform group-hover:rotate-6 transition-transform shadow-xl">
                  <h3 class="text-2xl font-bold">{{ mentor()?.name }}</h3>
                  <p class="text-indigo-200 text-sm font-medium">{{ mentor()?.specialty }}</p>
                  <p class="mt-4 text-xs font-bold bg-indigo-500/30 py-2 px-4 rounded-xl inline-block uppercase tracking-widest">{{ mentor()?.level }}</p>
                  
                  <div class="mt-10 pt-8 border-t border-indigo-400/30 text-left">
                    <p class="text-xs uppercase font-black text-indigo-300 mb-2">Descrição</p>
                    <p class="text-sm font-medium leading-relaxed opacity-90">{{ mentor()?.description }}</p>
                  </div>
                </div>
                <div class="absolute -left-10 -top-10 w-40 h-40 bg-indigo-400/20 rounded-full blur-3xl rounded-full"></div>
             </div>

             <!-- Booking Form -->
             <div class="lg:col-span-2 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-12 rounded-[2.5rem] shadow-sm transform hover:scale-[1.005] transition-transform duration-500">
                <form [formGroup]="bookingForm" (ngSubmit)="onSubmit()" class="flex flex-col space-y-8">
                   <div class="grid grid-cols-1 sm:grid-cols-2 gap-8">
                      <!-- Date Selection -->
                      <div>
                        <label class="block text-sm font-bold text-zinc-500 mb-3 px-1 uppercase tracking-wider">Selecione o Dia</label>
                        <input type="date" formControlName="date" 
                               class="w-full h-14 px-6 bg-zinc-50 dark:bg-zinc-800/50 border-2 border-transparent focus:border-indigo-600 rounded-2xl outline-none transition-all font-bold text-zinc-900 dark:text-zinc-50">
                        @if (bookingForm.get('date')?.touched && bookingForm.get('date')?.invalid) {
                           <p class="text-xs text-red-500 font-black mt-2 px-2 uppercase tracking-tighter">Escolha uma data válida.</p>
                        }
                      </div>

                      <!-- Time Selection -->
                      <div>
                        <label class="block text-sm font-bold text-zinc-500 mb-3 px-1 uppercase tracking-wider">Horário Disponível</label>
                        <select formControlName="time"
                                class="w-full h-14 px-6 bg-zinc-50 dark:bg-zinc-800/50 border-2 border-transparent focus:border-indigo-600 rounded-2xl outline-none transition-all font-bold text-zinc-900 dark:text-zinc-50 appearance-none">
                           <option value="" disabled selected>Escolha um horário</option>
                           <option value="09:00">09:00 AM</option>
                           <option value="11:00">11:00 AM</option>
                           <option value="14:00">14:00 PM</option>
                           <option value="16:00">16:00 PM</option>
                           <option value="19:00">19:00 PM</option>
                        </select>
                      </div>
                   </div>

                   <!-- Topic Selection -->
                   <div>
                      <label class="block text-sm font-bold text-zinc-500 mb-3 px-1 uppercase tracking-wider">O que deseja aprender?</label>
                      <textarea formControlName="topic" placeholder="Ex: Preciso de ajuda em arquitetura de microsserviços com Node..."
                                class="w-full h-40 p-6 bg-zinc-50 dark:bg-zinc-800/50 border-2 border-transparent focus:border-indigo-600 rounded-[2rem] outline-none transition-all font-medium text-zinc-900 dark:text-zinc-50 placeholder:text-zinc-300 dark:placeholder:text-zinc-600 resize-none"></textarea>
                   </div>

                   @if (successMsg()) {
                      <div class="bg-emerald-50 dark:bg-emerald-950/20 border-l-4 border-emerald-500 p-6 rounded-2xl">
                         <p class="text-emerald-700 dark:text-emerald-400 font-black flex items-center gap-3">
                           🎉 Agendamento realizado com sucesso! Redirecionando...
                         </p>
                      </div>
                   }

                   <div class="pt-6">
                      <button type="submit" 
                              [disabled]="bookingForm.invalid || isLoading()"
                              class="w-full h-16 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white text-xl font-black rounded-3xl shadow-2xl shadow-indigo-600/30 active:scale-95 transition-all flex items-center justify-center space-x-4">
                         @if (isLoading()) {
                            <span class="w-6 h-6 border-4 border-white border-t-transparent rounded-full animate-spin"></span>
                            <span>Aguarde um momento...</span>
                         } @else {
                            <span>Confirmar Agendamento</span>
                            <span class="bg-indigo-500/40 px-3 py-1 rounded-lg text-sm">R$ {{ mentor()?.pricePerHour }}</span>
                         }
                      </button>
                   </div>
                </form>
             </div>
          </div>
       } @else {
          <div class="flex flex-col items-center justify-center p-20 animate-pulse">
             <div class="w-20 h-20 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mb-10"></div>
             <p class="text-xl font-bold text-zinc-400">Carregando dados do Mentor...</p>
          </div>
       }
    </div>
  `,
  styles: []
})
export class BookingComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly mentorService = inject(MentorService);
  private readonly auth = inject(AuthService);
  private readonly appointmentService = inject(AppointmentService);

  mentor = signal<Mentor | null>(null);
  isLoading = signal(false);
  successMsg = signal(false);

  bookingForm: FormGroup = this.fb.group({
    date: ['', [Validators.required]],
    time: ['', [Validators.required]],
    topic: ['', [Validators.minLength(10), Validators.required]]
  });

  ngOnInit(): void {
    const mentorId = this.route.snapshot.paramMap.get('id');
    if (mentorId) {
      this.mentorService.getMentorById(mentorId).subscribe(m => {
        if (m) this.mentor.set(m);
      });
    }
  }

  onSubmit(): void {
    if (this.bookingForm.valid && this.mentor()) {
      const user = this.auth.currentUser();
      if (!user) return;

      this.isLoading.set(true);
      
      const newApp: Appointment = {
        id: Math.random().toString(36).substring(7),
        mentorId: this.mentor()!.id,
        mentorName: this.mentor()!.name,
        studentId: user.id,
        date: this.bookingForm.value.date,
        time: this.bookingForm.value.time,
        topic: this.bookingForm.value.topic,
        status: 'scheduled'
      };

      this.appointmentService.createAppointment(newApp).subscribe(() => {
        this.isLoading.set(false);
        this.successMsg.set(true);
        setTimeout(() => this.router.navigate(['/schedule']), 1500);
      });
    }
  }

  goBack(): void {
    this.router.navigate(['/mentors']);
  }
}
