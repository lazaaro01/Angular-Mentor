import { Injectable, signal, computed } from '@angular/core';
import { Mentor } from '../models/models';
import { Observable, of, delay, map } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class MentorService {
  private readonly MOCK_MENTORS: Mentor[] = [
    {
      id: 'm-1',
      name: 'Elena Gilbert',
      email: 'elena@dev.com',
      specialty: 'Frontend / Angular',
      level: 'Senior',
      description: 'Especialista em ecossistema Angular com 8 anos de experiência.',
      avatarUrl: 'https://i.pravatar.cc/150?u=m-1',
      pricePerHour: 150,
      rating: 4.9,
      categories: ['Angular', 'RxJS', 'TypeScript']
    },
    {
      id: 'm-2',
      name: 'Stefan Salvatore',
      email: 'stefan@dev.com',
      specialty: 'UI/UX Design',
      level: 'Specialist',
      description: 'Design focado em performance e usabilidade premium.',
      avatarUrl: 'https://i.pravatar.cc/150?u=m-2',
      pricePerHour: 200,
      rating: 5.0,
      categories: ['UI', 'UX', 'Figma']
    },
    {
      id: 'm-3',
      name: 'Damon Salvatore',
      email: 'damon@dev.com',
      specialty: 'Backend / Node.js',
      level: 'Senior',
      description: 'Arquitetura de microsserviços e escalabilidade extrema.',
      avatarUrl: 'https://i.pravatar.cc/150?u=m-3',
      pricePerHour: 180,
      rating: 4.8,
      categories: ['Node.js', 'PostgreSQL', 'AWS']
    },
    {
      id: 'm-4',
      name: 'Bonnie Bennett',
      email: 'bonnie@dev.com',
      specialty: 'Mobile / React Native',
      level: 'Pleno',
      description: 'Desenvolvimento multiplataforma com foco em mobile first.',
      avatarUrl: 'https://i.pravatar.cc/150?u=m-4',
      pricePerHour: 120,
      rating: 4.7,
      categories: ['React Native', 'Swift', 'Kotlin']
    }
  ];

  // Using signals for easy state management in the UI
  private _mentors = signal<Mentor[]>(this.MOCK_MENTORS);
  mentorsList = computed(() => this._mentors());

  getMentors(): Observable<Mentor[]> {
    return of(this.MOCK_MENTORS).pipe(delay(800));
  }

  getMentorById(id: string): Observable<Mentor | undefined> {
    return of(this.MOCK_MENTORS.find(m => m.id === id)).pipe(delay(400));
  }
}
